# Gym

Persoonlijke trainingsapp: push, pull, legs en abs, met 3D-figuren, voorstellen per oefening en een rusttimer.

- `index.html`: de volledige app
- `three.module.min.js`: 3D-bibliotheek [three.js](https://threejs.org) 0.160.0 (MIT)
- `sw.js`: zorgt dat de app zonder internet opent
- `manifest.webmanifest` en `icon-*.png`: icoon en naam op het beginscherm

Gegevens staan op het toestel en worden automatisch gekopieerd naar Supabase, via de functies `gym_lees` en `gym_bewaar`. Er is bewust geen login.
