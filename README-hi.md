# dsh-construction-doc-check

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[中文](README.md) | [English](README-en.md)

DeepSeek Harness के लिए निर्माण संग्रह निर्देशिका चेकर: सापेक्ष पथ द्वारा 12 आवश्यक दस्तावेज़ श्रेणियों को सत्यापित करता है और पुराने संस्करण डुप्लिकेट या शून्य-बाइट फ़ाइलों को चिह्नित करता है — ऑफ़लाइन, केवल-पढ़ने के लिए और केवल फ़ाइल नाम निरीक्षण।

![dsh-construction-doc-check tool card](docs/assets/dsh-construction-doc-check-tool-card-2026-12-13.png)

## अवलोकन

`dsh-construction-doc-check` निर्माण दस्तावेज़ नियंत्रकों, साइट पर्यवेक्षकों और परियोजना मालिकों के लिए एक स्थानीय, केवल-पढ़ने वाला निर्देशिका चेकर है (और अप्रचलित `dsh-settlement-docs` का अनुशंसित प्रतिस्थापन है)। पहले मैन्युअल स्प्रेडशीट की आवश्यकता के बिना, यह 14 संस्करणित नियमों (12 आवश्यक श्रेणियां + 2 संग्रह-स्तरीय जांच) के विरुद्ध सापेक्ष पथ और फ़ाइल आकार द्वारा फ़ोल्डर स्कैन करता है।

## त्वरित शुरुआत

### 1. प्लगइन इंस्टॉल करें

```bash
dsh plugin --profile <name> add dsh-construction-doc-check
```

### 2. बंडल किए गए नमूने के साथ चलाएं

DeepSeek Harness चैट में पूछें:

> Scan the bundled construction archive directory and tell me which document categories are present and which are missing.

या बंडल की गई सत्यापन स्क्रिप्ट चलाएं:

```bash
node samples/quickstart/run.mjs --check
```

प्लगइन `samples/quickstart/input/archive` (7 निर्देशिकाएं, 12 फ़ाइलें) स्कैन करता है और श्रेणी कवरेज व संरचित `resultJson` आउटपुट करता है।

![dsh-construction-doc-check quickstart example](docs/assets/quickstart.png)

## मुख्य क्षमताएँ

- **सापेक्ष पथ द्वारा 12 श्रेणी जांच (CD-001…CD-030)**: फ़ाइल एक्सटेंशन की परवाह किए बिना फ़ोल्डर और फ़ाइल नामों (जैसे `危大工程/模板工程验收记录.docx`) का मिलान करता है।
- **2 संग्रह-स्तरीय जांच**: `CD-040` संभावित पुराने संस्करण डुप्लिकेट (`(1)`, `副本`, `最终`, `最新`, `修订`, `旧版`, `V2`, आदि) चिह्नित करता है; `CD-041` श्रेणी को उपस्थित रखते हुए शून्य-बाइट फ़ाइलों को अलग से चिह्नित करता है।
- **डेटा-संचालित नियम पैक और उद्धरण गेट**: नियम `rules/construction-doc-check.yaml` (संस्करण `2026.1`) में हैं; `check:citations` `rules/evidence/clauses.md` के विरुद्ध अंश सत्यापित करता है।
- **शून्य सामग्री पठन**: केवल निर्देशिका वृक्ष, सापेक्ष पथ और बाइट आकार की जांच करता है।

## यह कैसे काम करता है

शुद्ध ऑफ़लाइन ESM के रूप में, यह टूल `maxDepth` और `skipDirs` सीमाओं के भीतर `dir` को स्कैन करता है, 12 पथ नियमों और 2 संग्रह नियमों का मूल्यांकन करता है और Markdown रसीद, `warnings` व `resultJson` लौटाता है।

![dsh-construction-doc-check workflow](docs/assets/dsh-construction-doc-check-flow-v5-light.svg)

## कमांड, टूल और UI

| टूल | जोखिम स्तर | उद्देश्य |
|---|---|---|
| `construction_doc_check` | R0 (केवल-पढ़ने के लिए) | 12 आवश्यक श्रेणियों, संस्करण डुप्लिकेट और शून्य-बाइट फ़ाइलों के लिए निर्माण संग्रह फ़ोल्डर (`dir`) स्कैन करता है |

पैरामीटर (`dir`, `rulePackFile`, `maxDepth`), स्कैन डिफ़ॉल्ट और संदर्भित मानकों के लिए [docs/configuration.md](docs/configuration.md) देखें।

## कॉन्फ़िगरेशन

`cordis.patch.yml` में `rulePackFile` (डिफ़ॉल्ट `rules/construction-doc-check.yaml`) और `timeoutMs` (डिफ़ॉल्ट `120000`) ओवरराइड करें। स्कैन सीमाएँ (`maxDepth: 6`, `skipDirs`, `emptyFileBytes: 0`) नियम पैक में परिभाषित हैं। पूर्ण विवरण [docs/configuration.md](docs/configuration.md) में हैं।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **केवल-पढ़ने के लिए और केवल फ़ाइल नाम**: कभी भी फ़ाइल सामग्री नहीं खोलता, डिस्क पर कुछ नहीं लिखता, शून्य नेटवर्क कॉल करता है और कोई बाहरी मॉडल कॉल नहीं करता।
- **उपस्थिति ≠ अनुपालन**: दस्तावेज़ सामग्री, हस्ताक्षर या प्रतियों की संख्या की जांच नहीं करता; गायब श्रेणी का अर्थ केवल यह है कि कोई मिलान पथ नहीं मिला।
- **स्पष्ट स्कैन चेतावनियाँ**: अपठनीय निर्देशिकाएँ, गहराई कटौती और खाली फ़ोल्डर `warnings` में दिखाए जाते हैं।

## संगतता

<!-- automd:compat -->
DeepSeek Harness `>=0.4.0-alpha.1 <0.5.0-0` · Node.js `>=24.9.0 <25` · ऑफ़लाइन केवल-पढ़ने वाला निर्देशिका स्कैनर
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **5,136** (2026-10-23 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-10-23:2026-12-21/dsh-construction-doc-check); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## विस्तार और उन्नत उपयोग

- क्षेत्रीय निर्माण संग्रह नियमों के लिए `rules/construction-doc-check.yaml` को अनुकूलित करें और `rulePackFile` के माध्यम से पथ पास करें।
- प्रोफ़ाइल कॉन्फ़िगरेशन संपादित किए बिना प्रति कॉल `maxDepth` ओवरराइड करें।

## सामान्य प्रश्न

**प्र: क्या शून्य-बाइट फ़ाइलें गायब श्रेणियों के रूप में गिनी जाती हैं?**
उ: नहीं। उपस्थिति और उपयोगिता अलग-अलग रिपोर्ट की जाती हैं; शून्य-बाइट फ़ाइलें उपस्थित मानी जाती हैं जबकि `CD-041` उन्हें अनुपयोगी चिह्नित करता है।

**प्र: क्या यह मेरे PDF, Word दस्तावेज़ या CAD फ़ाइलें खोलता है?**
उ: नहीं। केवल सापेक्ष पथ, फ़ाइल नाम और बाइट आकार की जांच की जाती है।

**प्र: कौन सी निर्देशिकाएँ डिफ़ॉल्ट रूप से छोड़ दी जाती हैं?**
उ: `.git`, `node_modules`, `__MACOSX`, `临时`, `废稿`, और `旧版备份` (`scan.skipDirs` में कॉन्फ़िगर करने योग्य)।

## पारिस्थितिकी तंत्र और अंतरसंचालनीयता

- अप्रचलित [dsh-settlement-docs](https://github.com/PerryLink/dsh-settlement-docs) का अनुशंसित प्रतिस्थापन; [dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check) और [dsh-progress-payment](https://github.com/PerryLink/dsh-progress-payment) के साथ जुड़ता है।
- [docs/family.md](docs/family.md) में सभी 99 PerryLink DSH प्लगइन देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm run check
```

`pnpm run check` `pnpm run typecheck && pnpm test && pnpm run check:citations && pnpm run check:readmes && pnpm run verify:self-contained && pnpm run check:lockfile` चलाता है।

[Apache-2.0](LICENSE) के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
