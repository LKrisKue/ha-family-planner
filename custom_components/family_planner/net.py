"""Fetching a public web page (recipe import) without turning Home Assistant into a door to the home network.

Only http(s) on the usual ports, only public addresses (checked again after every redirect),
at most 3 redirects, 10 seconds and 3 MB.
"""

from __future__ import annotations

import asyncio
import ipaddress
import socket
from urllib.parse import urljoin, urlsplit

import aiohttp

from homeassistant.core import HomeAssistant
from homeassistant.helpers.aiohttp_client import async_get_clientsession

MAX_BYTES = 3 * 1024 * 1024
MAX_REDIRECTS = 3
TIMEOUT = aiohttp.ClientTimeout(total=10)
PORTS = {"http": 80, "https": 443}


class FetchError(Exception):
    """code: bad_url | not_public | fetch_failed | too_large"""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _is_public(address: str) -> bool:
    ip = ipaddress.ip_address(address)
    if isinstance(ip, ipaddress.IPv6Address) and ip.ipv4_mapped:
        ip = ip.ipv4_mapped
    return ip.is_global and not ip.is_multicast


async def assert_public_url(hass: HomeAssistant, url: str) -> str:
    """Checks scheme, port and every address the host resolves to. Returns the URL."""
    if url.startswith("webcal://"):
        url = "https://" + url[len("webcal://") :]
    parts = urlsplit(url)
    if parts.scheme not in PORTS or not parts.hostname or parts.username or parts.password:
        raise FetchError("bad_url")
    if parts.port not in (None, PORTS[parts.scheme]):
        raise FetchError("bad_url")
    try:
        infos = await hass.loop.getaddrinfo(parts.hostname, PORTS[parts.scheme], type=socket.SOCK_STREAM)
    except OSError as err:
        raise FetchError("fetch_failed") from err
    if not infos or not all(_is_public(info[4][0]) for info in infos):
        raise FetchError("not_public")
    return url


async def fetch_public_text(hass: HomeAssistant, url: str) -> tuple[str, str]:
    """GET a public page; returns (final URL, text)."""
    session = async_get_clientsession(hass)
    current = await assert_public_url(hass, url)
    for _ in range(MAX_REDIRECTS + 1):
        try:
            async with session.get(
                current,
                allow_redirects=False,
                timeout=TIMEOUT,
                headers={"Accept": "text/html,application/xhtml+xml", "User-Agent": "Mozilla/5.0 (Familienplaner)"},
            ) as response:
                if response.status in (301, 302, 303, 307, 308):
                    location = response.headers.get("Location")
                    if not location:
                        raise FetchError("fetch_failed")
                    current = await assert_public_url(hass, urljoin(current, location))
                    continue
                if response.status != 200:
                    raise FetchError("fetch_failed")
                if (response.content_length or 0) > MAX_BYTES:
                    raise FetchError("too_large")
                body = bytearray()
                async for chunk in response.content.iter_chunked(64 * 1024):
                    body.extend(chunk)
                    if len(body) > MAX_BYTES:
                        raise FetchError("too_large")
                charset = response.charset or "utf-8"
                return current, body.decode(charset, errors="replace")
        except (aiohttp.ClientError, asyncio.TimeoutError, LookupError) as err:
            raise FetchError("fetch_failed") from err
    raise FetchError("fetch_failed")
