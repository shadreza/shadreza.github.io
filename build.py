#!/usr/bin/env python3
"""Build site/index.html from src/. Usage: python3 build.py  (OUT=path to write elsewhere)"""
import json, os, pathlib
R = pathlib.Path(__file__).resolve().parent
P = R / "src" / "parts"
CSS = ["base", "extra", "motion", "build", "ops", "mg", "theme"]
head = (R / "src" / "head.html").read_text()
css = "".join((P / f"{n}.css").read_text() for n in CSS)
data = json.dumps(json.loads((P / "data.json").read_text()), ensure_ascii=False, indent=1).replace("<", "\\u003c")
shell = (P / "shell.html").read_text()
app = (P / "app.js").read_text()
doc = ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<script type="text/plain" id="head">' + head + '</script>\n'
       + head + '\n<style id="css">' + css + '</style>\n</head>\n<body>\n<template id="shell">' + shell
       + '</template>\n<script type="application/json" id="data">' + data + '</script>\n<script id="app">' + app
       + '</script>\n</body>\n</html>\n')
out = pathlib.Path(os.environ.get("OUT", R / "site" / "index.html"))
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(doc)
print(f"wrote {out} ({len(doc):,} bytes)")
