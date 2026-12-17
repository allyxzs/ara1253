# ARA 1253 Pricing Assistant — TypeScript on Node 22+ (type stripping), zero dependencies.
.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1253 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1253 demo
grafico:
	./bin/ara1253 grafico > assets/grafico.svg
serve:
	./bin/ara1253 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1253 grafico > /tmp/ara1253-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1253-grafico-check.svg
	./bin/ara1253 demo > /dev/null
	./bin/ara1253 automate exemplo/dados.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
