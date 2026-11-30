.PHONY: setup sprites dev test build video clean
setup:
	npm ci
	python3 -m venv .venv
	.venv/bin/pip install -r requirements.txt
	npx playwright install chromium
sprites:
	.venv/bin/python scripts/extract-sprites.py
dev:
	npm run dev
test:
	npm test
	npm run check:browser
build:
	npm run build
video:
	npm run video -- $(ARGS)
clean:
	rm -rf dist output
