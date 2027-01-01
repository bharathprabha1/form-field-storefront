"""Native macOS Safari WebDriver checks. Not Playwright's WebKit browser."""
import subprocess
import time
from urllib.request import urlopen
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait, Select

BASE = "http://127.0.0.1:8090/"
server = subprocess.Popen(["python3", "-m", "http.server", "8090", "--bind", "127.0.0.1", "--directory", "dist"])
driver = None
try:
    for _ in range(30):
        try:
            with urlopen(BASE, timeout=1) as response:
                if response.status == 200:
                    break
        except OSError:
            time.sleep(0.5)
    else:
        raise RuntimeError("Local test server is unavailable")
    driver = webdriver.Safari()
    print("Native Safari capabilities:", driver.capabilities.get("browserName"), driver.capabilities.get("browserVersion"), driver.capabilities.get("platformName"), flush=True)
    assert driver.capabilities.get("browserName", "").lower() == "safari"
    driver.set_window_size(1200, 900)
    wait = WebDriverWait(driver, 15)

    def find(selector):
        return wait.until(lambda d: d.find_element(By.CSS_SELECTOR, selector))

    def count(selector, total):
        wait.until(lambda d: len(d.find_elements(By.CSS_SELECTOR, selector)) == total)

    def center(selector):
        element = find(selector)
        driver.execute_script("arguments[0].scrollIntoView({block: 'center', inline: 'nearest', behavior: 'instant'})", element)
        wait.until(lambda d: d.execute_script("""
            const r = arguments[0].getBoundingClientRect();
            const t = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
            return !!t && (t === arguments[0] || arguments[0].contains(t));
        """, element))
        return element

    def click(selector):
        center(selector).click()

    driver.get(BASE)
    driver.execute_script("localStorage.clear()")
    driver.refresh()
    count("#products article", 12)
    print("PASS: native Safari jQuery catalogue", flush=True)
    Select(center("#sort")).select_by_value("low")
    wait.until(lambda d: d.find_element(By.CSS_SELECTOR, "#products h3").text == "The Everyday Crew Socks")
    print("PASS: native Safari sorting", flush=True)
    click('button[aria-label="Add The Velora Tote to bag"]')
    click("#open-bag")
    wait.until(lambda d: d.find_element(By.CSS_SELECTOR, "#grand-total").text == "$44.95")
    click('button[aria-label="Remove The Velora Tote"]')
    wait.until(lambda d: d.find_element(By.CSS_SELECTOR, "#grand-total").text == "$0.00")
    print("PASS: native Safari cart and shipping", flush=True)
    driver.get(BASE + "react/")
    count("article", 12)
    click('button[aria-label="Add The Velora Tote to React bag"]')
    driver.refresh()
    wait.until(lambda d: any("Bag 1" in " ".join(e.text.split()) for e in d.find_elements(By.CSS_SELECTOR, "button")))
    print("PASS: native Safari React catalogue and persistence", flush=True)
    driver.get(BASE + "design/")
    find("h1")
    for width in (768, 1024, 1200):
        driver.set_window_size(width, 800)
        assert driver.execute_script("return document.documentElement.scrollWidth <= innerWidth + 1")
    print("PASS: native Safari design responsive smoke", flush=True)
finally:
    if driver:
        driver.quit()
    server.terminate()
    server.wait(timeout=10)
