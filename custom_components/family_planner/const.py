"""Constants of the family planner."""

from __future__ import annotations

DOMAIN = "family_planner"
VERSION = "0.16.0"

STORAGE_VERSION = 1

# Sidebar panel and static files
PANEL_PATH = "familie"
STATIC_URL = f"/{DOMAIN}_static"
PANEL_URL = f"{STATIC_URL}/family-planner-panel.js"

# Member settings
ROLES = ("adult", "child")
COLORS = ("sun", "tangerine", "raspberry", "lilac", "sky", "mint", "kiwi", "sand")

# Shopping categories in the walking order of a typical German supermarket
CATEGORIES = (
    "produce",
    "bakery",
    "dairy",
    "meat_fish",
    "pantry",
    "frozen",
    "sweets",
    "drinks",
    "toiletries",
    "household",
    "other",
)

# Limits that keep the stored data small and the UI sane
MAX_NAME = 80
MAX_QUANTITY = 30
MAX_MEMBER_NAME = 40
MAX_SHOPPING_ITEMS = 500
MAX_SUGGESTIONS = 300
MAX_EVENTS = 2000
MAX_TITLE = 120
MAX_LOCATION = 200
MAX_NOTES = 2000
MAX_CALENDARS = 30
MAX_RECIPES = 1000
MAX_INGREDIENTS = 100
PLAN_KEEP_DAYS = 120
SLOTS = ("lunch", "dinner")
MAX_CHORES = 300
MAX_BIRTHDAYS = 1000
MAX_REWARDS = 200
COMPLETIONS_KEEP_DAYS = 120
MAX_LUNCHBOX_PLANS = 10
MAX_LUNCHBOX_ITEMS = 2000

# Categories of own events (filter in the calendar)
EVENT_CATEGORIES = ("school", "sport", "music", "doctor", "work", "leisure", "family")
# Reminder before an event, in minutes
REMIND_MINUTES = (5, 10, 15, 30, 60, 120, 1440)
WEEKDAYS = (1, 2, 3, 4, 5, 6, 7)
