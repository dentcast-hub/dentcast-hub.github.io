"""Image license metadata must not turn a third-party image into our artwork."""
import ast
import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SCRIPT = ROOT / ".github/scripts/gen_sitemap.py"
LDJSON = re.compile(r'<script\b[^>]*type=["\']application/ld\+json["\'][^>]*>(.*?)</script>', re.S | re.I)


def image_walker():
    # The sitemap script also generates the actual sitemap at import time.
    # Load just its production walker for this side-effect-free check.
    node = next(n for n in ast.parse(SCRIPT.read_text()).body
                if isinstance(n, ast.FunctionDef) and n.name == "_walk_image_objects")
    ns = {"DOMAIN_IR": "https://dentcast.ir",
          "IMAGE_EXT_RE": re.compile(r"\.(?:webp|jpe?g|png|gif|avif)(?:\?.*)?$", re.I)}
    exec(compile(ast.Module(body=[node], type_ignores=[]), str(SCRIPT), "exec"), ns)
    return ns["_walk_image_objects"]


class ImageMetadataTest(unittest.TestCase):
    def test_explicit_litecast_images_and_rights(self):
        walk = image_walker()
        expected = {40: 2, 42: 1, 43: 1, 44: 1, 46: 1, 51: 1}
        for num, count in expected.items():
            with self.subTest(page=num):
                text = (ROOT / f"litecast/lite-CAST{num}.html").read_text()
                urls = []
                for raw in LDJSON.findall(text):
                    data = json.loads(raw)
                    walk(data, urls)
                    if data.get("@type") != "MedicalWebPage":
                        continue
                    for image in data["image"]:
                        if num in (40, 42, 46):
                            self.assertEqual(image["creator"]["name"], "DentCast")
                            self.assertEqual(image["license"], "https://dentcast.ir/about.html#image-rights")
                            self.assertEqual(image["acquireLicensePage"], image["license"])
                        else:
                            self.assertIsInstance(image, str)
                self.assertEqual(len(urls), count)
        self.assertIn('id="image-rights"', (ROOT / "about.html").read_text())

    def test_does_not_infer_licensing_or_sitemap_from_logo(self):
        walk = image_walker()
        urls = []
        walk({"@type": "MedicalWebPage", "url": "https://dentcast.ir/litecast/x.html",
              "image": ["https://dentcast.ir/logo-v2.png",
                        "https://example.com/litecast/third-party.webp",
                        "https://dentcast.ir/litecast/explicit.webp"]}, urls)
        walk({"@type": "ImageObject", "url": "https://dentcast.org/logo-v2.png"}, urls)
        self.assertEqual(urls, ["https://dentcast.ir/litecast/explicit.webp"])


if __name__ == "__main__":
    unittest.main()
