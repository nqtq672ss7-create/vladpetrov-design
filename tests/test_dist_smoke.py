from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"


def test_required_production_files_exist() -> None:
    required = [
        DIST / "index.html",
        DIST / "CNAME",
        DIST / "robots.txt",
        DIST / "sitemap.xml",
        DIST / "yandex_fb9d484ad3708b34.html",
        DIST / "case" / "focus" / "index.html",
        DIST / "case" / "duplex" / "index.html",
        DIST / "portfolio" / "web" / "index.html",
        DIST / "offer" / "index.html",
        DIST / "privacy" / "index.html",
        DIST / "terms" / "index.html",
    ]
    missing = [str(p.relative_to(ROOT)) for p in required if not p.is_file()]
    assert not missing, f"Missing build outputs: {missing}"


def test_cname_and_canonical_domain() -> None:
    assert (DIST / "CNAME").read_text(encoding="utf-8").strip() == "bypetrov.com"
    index_html = (DIST / "index.html").read_text(encoding="utf-8")
    assert "https://bypetrov.com/" in index_html
    assert "vladpetrov-design.ru" not in index_html
