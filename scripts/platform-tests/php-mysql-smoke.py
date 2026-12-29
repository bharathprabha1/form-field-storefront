"""Run against the isolated PHP/MySQL catalogue from extras/php-mysql/compose.yaml."""
import json
import os
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

BASE = os.environ.get("PHP_CATALOG_URL", "http://127.0.0.1:8085").rstrip("/")


def request(path, method="GET"):
    req = Request(BASE + path, method=method)
    try:
        with urlopen(req, timeout=5) as response:
            return response.status, response.headers, response.read()
    except HTTPError as response:
        return response.code, response.headers, response.read()


def catalogue(params=None, expected=200):
    suffix = "?" + urlencode(params) if params else ""
    status, headers, raw = request("/products.php" + suffix)
    assert status == expected, (status, expected, raw[:200])
    assert headers.get_content_type() == "application/json"
    assert headers.get("X-Content-Type-Options") == "nosniff"
    return json.loads(raw)


# Compose's database health check can become ready before seed import finishes.
for attempt in range(60):
    try:
        if len(catalogue()) == 4:
            break
    except (URLError, TimeoutError, AssertionError):
        pass
    time.sleep(2)
else:
    raise RuntimeError("Catalogue did not return four seeded products")

status, _, html = request("/")
assert status == 200 and (b"Form &amp; Field" in html or b"Form & Field" in html)
rows = catalogue()
assert {r["id"] for r in rows} == {"tee", "tote", "cap", "sneaker"}
assert all(isinstance(r["price"], (int, float)) for r in rows)
print("PASS: seeded catalogue and JSON contract")

assert [r["id"] for r in catalogue({"q": "tote"})] == ["tote"]
assert {r["id"] for r in catalogue({"q": "Accessories"})} == {"tote", "cap"}
assert catalogue({"q": "no matching item"}) == []
print("PASS: name/category search and empty result")

low = [r["price"] for r in catalogue({"sort": "low"})]
high = [r["price"] for r in catalogue({"sort": "high"})]
assert low == sorted(low) and high == sorted(high, reverse=True)
print("PASS: ascending and descending sorting")

assert catalogue({"sort": "invalid"}, 400)["error"] == "Invalid sort"
assert catalogue({"q": "x" * 121}, 400)["error"] == "Invalid query"
assert catalogue({"q[]": "x"}, 400)["error"] == "Invalid query"
print("PASS: invalid sort, oversized search, invalid query type")

assert catalogue({"q": "' OR 1=1 --"}) == []
assert len(catalogue()) == 4
status, headers, body = request("/products.php", method="POST")
assert status == 405 and headers.get("Allow") == "GET"
assert json.loads(body)["error"] == "Method not allowed"
print("PASS: literal SQL-like query and unsupported HTTP verb")
