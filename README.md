# Disaster-Aware Travel Planner

Final-year project. A travel planner for northern Pakistan that checks NDMA
weather advisories against the user's itinerary and offers to repair the
plan when a stop becomes unsafe.

## Scope right now: frontend only

This repository holds the React Native (Expo) frontend. No backend and no
repair engine yet. The 9 screens from the user-flows document are built
here, with the travel dataset bundled as JSON so the app works offline,
and the cost formula for display. Alert and repair screens run on clearly
marked mock data until the backend exists.

## Data

The travel dataset behind the planner lives alongside this project:
9 locations, 10 attractions and 10 hotels per location, all road
distances among them plus 10 starting cities, and daily costs. All prices
in PKR, 2026, indicative for planning and demo, not booking-grade.

## Status

First commit. Scope note and project description only; no app code yet.
