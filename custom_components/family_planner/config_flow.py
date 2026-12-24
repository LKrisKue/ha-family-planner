"""Config flow: only the family name – everything else happens in the panel."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import ConfigFlow, ConfigFlowResult

from .const import DOMAIN, MAX_MEMBER_NAME


class FamilyPlannerConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        errors: dict[str, str] = {}
        if user_input is not None:
            name = user_input["name"].strip()
            if not name or len(name) > MAX_MEMBER_NAME:
                errors["name"] = "invalid_name"
            else:
                return self.async_create_entry(title=name, data={})
        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema({vol.Required("name", default="Familie"): str}),
            errors=errors,
        )
