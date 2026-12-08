import type { Language } from './translations'

export type TestCaseStatus = 'Passed' | 'Failed' | 'Verified (Black Box)' | 'Planned (TODO)'

export interface TestCaseRow {
  id: string
  scenario: string
  testSteps: string[]
  expectedResult: string
  actualResult: string
  status: TestCaseStatus
  notes?: string
}

export interface BugReportItem {
  bugId: string
  title: string
  module: string
  severity: 'Low' | 'Medium' | 'High' | 'Critical'
  priority: 'Low' | 'Medium' | 'High'
  status: 'Open' | 'Resolved' | 'Needs Investigation'
  stepsToReproduce: string[]
  expectedResult: string
  actualResult: string
  evidence: string
}

export interface ExecutionBrowserRow {
  caseId: string
  chromium: string
  firefox: string
  webkit: string
  summary: string
}

export interface QAProject {
  slug: string
  order: string
  title: string
  shortTitle: string
  tagline: string
  category: string
  tools: string[]
  statusBadge: string
  isPlaceholder?: boolean
  repoUrl?: string
  targetUrl?: string
  thumbnail?: string
  overview: string
  objectives: string[]
  applicationUnderTest: {
    name: string
    type: string
    description: string
    urlOrRepo: string
  }
  testingScope: {
    inScope: string[]
    outOfScope: string[]
  }
  testEnvironment: {
    label: string
    value: string
  }[]
  testScenarios: {
    id: string
    title: string
    objective: string
  }[]
  testCases: TestCaseRow[]
  executionResults: {
    executedAt: string
    commandOrMethod: string
    summaryStats: {
      label: string
      value: string
      tone?: 'neutral' | 'success' | 'danger' | 'warning'
    }[]
    browserMatrix?: ExecutionBrowserRow[]
    notes: string[]
  }
  bugReports: BugReportItem[]
  testSummary: {
    conclusion: string
    recommendations: string[]
  }
  codeSnippet?: {
    filename: string
    language: string
    code: string
  }
  evidenceGallery?: {
    src: string
    caption: string
  }[]
  apiSpecAreas?: {
    method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
    area: string
    validationFocus: string
    status: string
  }[]
}

export interface DevProject {
  id: string
  title: string
  role: string
  period: string
  category: string
  image?: string
  repoUrl: string
  summary: string
  architecture: string[]
  workflow: string[]
  techStack: string[]
  qaRelevance: string
}

const qaProjectsEn: QAProject[] = [
  {
    slug: 'siakad-automated-testing',
    order: 'PROJECT 01',
    title: 'SIAKAD Automated Testing',
    shortTitle: 'SIAKAD Automated E2E Testing',
    tagline:
      'Cross-browser end-to-end automated testing using Playwright and TypeScript on State Polytechnic of Malang Academic Information System (SIAKAD).',
    category: 'Automated Testing (Playwright + TypeScript)',
    tools: ['Playwright v1.64.1', 'TypeScript', 'Chromium', 'Firefox', 'WebKit', 'Node.js v24.15.0'],
    statusBadge: 'Executed · 7/9 Browser Runs Passed',
    repoUrl: 'https://github.com/qulbiazz/playwright-siakad',
    targetUrl: 'https://siakad.polinema.ac.id/beranda',
    thumbnail: '/qa-evidence/siakad-terminal-run.png',
    overview:
      'An automated browser testing project developed for the Software Quality Assurance (Penjaminan Mutu Perangkat Lunak) coursework using Playwright Test and TypeScript. The test suite verifies availability, page content rendering, and navigation link presence on the SIAKAD Politeknik Negeri Malang portal across Chromium, Firefox, and WebKit engines.',
    objectives: [
      'Verify that the SIAKAD homepage loads successfully with a valid HTTP response (< 400) and visible document body.',
      'Validate that rendered DOM text content is non-empty across multiple browser engines.',
      'Check cross-browser consistency of navigation link detection using semantic role locators.',
      'Document actual execution outcomes, failure context, and reproducible root-cause hypotheses without altering expectations prematurely.',
    ],
    applicationUnderTest: {
      name: 'SIAKAD Politeknik Negeri Malang',
      type: 'Web-based Academic Information System',
      description:
        'Official academic information portal for students and staff at State Polytechnic of Malang, serving login access, academic announcements, and payment mechanism links.',
      urlOrRepo: 'https://siakad.polinema.ac.id/beranda',
    },
    testingScope: {
      inScope: [
        'Homepage availability & HTTP response status (< 400) when response object is returned (TC001)',
        'Rendered page text content check via body innerText() length > 0 (TC002)',
        'Navigation link presence verification via getByRole("link") across Chromium, Firefox, and WebKit (TC003)',
      ],
      outOfScope: [
        'Authenticated student/lecturer login flows and credential submission',
        'KRS/KHS transactional data modification or database persistence',
        'Mobile viewport emulation (commented out in playwright.config.ts)',
      ],
    },
    testEnvironment: [
      { label: 'Target URL', value: 'https://siakad.polinema.ac.id/beranda' },
      { label: 'Test Framework', value: '@playwright/test v1.64.1 (TypeScript)' },
      { label: 'Runtime', value: 'Node.js v24.15.0' },
      { label: 'Browsers', value: 'Chromium, Firefox, WebKit (Desktop)' },
      { label: 'Execution Date', value: '05 November 2026, 07:00 WIB' },
      { label: 'Test File', value: 'tests/siakad.spec.ts' },
    ],
    testScenarios: [
      {
        id: 'SC-01',
        title: 'Homepage Availability & Body Visibility',
        objective: 'Ensure https://siakad.polinema.ac.id/beranda responds without 4xx/5xx errors and renders a visible <body> element.',
      },
      {
        id: 'SC-02',
        title: 'Rendered Page Content Verification',
        objective: 'Verify that the loaded SIAKAD homepage contains readable text content rather than a blank page.',
      },
      {
        id: 'SC-03',
        title: 'Cross-Browser Navigation Link Detection',
        objective: 'Confirm that interactive navigation links are discoverable via accessibility role "link" across Chromium, Firefox, and WebKit.',
      },
    ],
    testCases: [
      {
        id: 'TC001',
        scenario: 'Membuka halaman beranda (Open homepage)',
        testSteps: [
          'Navigate to https://siakad.polinema.ac.id/beranda with waitUntil: "domcontentloaded" and timeout 60000ms.',
          'Log HTTP response status if response is returned and assert response.status() < 400.',
          'Assert that page.locator("body") is visible.',
        ],
        expectedResult: 'HTTP status < 400 and body element is visible on all 3 browsers.',
        actualResult: 'Passed on Chromium, Firefox, and WebKit (3/3 passed; HTTP 200 logged).',
        status: 'Passed',
        notes: 'Note: In one earlier headed run, Firefox TC001 experienced a toBeVisible() failure, while the formal report execution on 05 Nov 2026 passed 3/3.',
      },
      {
        id: 'TC002',
        scenario: 'Memastikan halaman memiliki konten (Verify page has content)',
        testSteps: [
          'Open https://siakad.polinema.ac.id/beranda (waitUntil: "domcontentloaded").',
          'Extract text using page.locator("body").innerText().',
          'Assert content.trim().length > 0.',
        ],
        expectedResult: 'Trimmed body innerText length is greater than 0 across all 3 browsers.',
        actualResult: 'Passed on Chromium (188 chars), Firefox (178 chars), and WebKit (187 chars) — 3/3 passed.',
        status: 'Passed',
      },
      {
        id: 'TC003',
        scenario: 'Memeriksa link navigasi (Verify navigation links)',
        testSteps: [
          'Open https://siakad.polinema.ac.id/beranda (waitUntil: "domcontentloaded").',
          'Query links with page.getByRole("link") and count elements.',
          'Assert totalLinks > 0.',
        ],
        expectedResult: 'At least 1 navigation link is detected (totalLinks > 0) across Chromium, Firefox, and WebKit.',
        actualResult:
          'Chromium: Passed (3 links detected). Firefox: Failed (0 links received). WebKit: Failed (0 links received). Exit code 1.',
        status: 'Failed',
        notes: 'Error context snapshot captured in test-results-laporan/siakad-Testing-Website-SIA-9bfc2-3---Memeriksa-link-navigasi-firefox/error-context.md.',
      },
    ],
    executionResults: {
      executedAt: '05 November 2026, 07:00 SE Asia Standard Time',
      commandOrMethod: 'npm exec playwright -- test --grep "TC00" --reporter=list --output=test-results-laporan',
      summaryStats: [
        { label: 'Total Executions', value: '9 (3 cases × 3 browsers)', tone: 'neutral' },
        { label: 'Passed', value: '7', tone: 'success' },
        { label: 'Failed', value: '2 (TC003 Firefox & WebKit)', tone: 'danger' },
        { label: 'Exit Code', value: '1 (Failed)', tone: 'warning' },
      ],
      browserMatrix: [
        {
          caseId: 'TC001 — Open Homepage',
          chromium: 'Passed',
          firefox: 'Passed',
          webkit: 'Passed',
          summary: '3/3 Passed',
        },
        {
          caseId: 'TC002 — Body Content',
          chromium: 'Passed (188 chars)',
          firefox: 'Passed (178 chars)',
          webkit: 'Passed (187 chars)',
          summary: '3/3 Passed',
        },
        {
          caseId: 'TC003 — Navigation Links',
          chromium: 'Passed (3 links)',
          firefox: 'Failed (0 links)',
          webkit: 'Failed (0 links)',
          summary: '1/3 Passed',
        },
      ],
      notes: [
        'Overall suite status is NOT PASSED (Exit code 1) due to TC003 failures in Firefox and WebKit.',
        'TC001 only asserts HTTP status when response !== null; if a navigation yields no response object, body visibility alone would still pass.',
        'TC002 verifies non-empty body text (> 0 chars) but does not assert SIAKAD-specific UI landmarks such as the login form or institutional branding.',
      ],
    },
    bugReports: [
      {
        bugId: 'BUG-SIAKAD-001',
        title: 'Navigation link locator returns 0 elements on Firefox and WebKit at domcontentloaded',
        module: 'Homepage Navigation & Cross-Browser DOM Readiness (siakad.polinema.ac.id/beranda)',
        severity: 'Medium',
        priority: 'Medium',
        status: 'Needs Investigation',
        stepsToReproduce: [
          'Run Playwright suite against https://siakad.polinema.ac.id/beranda using tests/siakad.spec.ts.',
          'In TC003, call await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 }).',
          'Immediately execute await page.getByRole("link").count() across Chromium, Firefox, and WebKit.',
        ],
        expectedResult:
          'All three browsers detect at least 1 link (Chromium detects 3 links: PEMBAYARAN DAFTAR ULANG, LIHAT MEKANISME, Lupa Password?).',
        actualResult:
          'Chromium returned 3 links (Passed), whereas Firefox and WebKit returned 0 links (Failed: expect(received).toBeGreaterThan(0), Expected: > 0, Received: 0). However, Playwright error-context.md page snapshot shows the 3 links present in the settled DOM.',
        evidence:
          'test-results-laporan/siakad-Testing-Website-SIA-9bfc2-3---Memeriksa-link-navigasi-firefox/error-context.md & terminal execution log (Exit code 1).',
      },
    ],
    testSummary: {
      conclusion:
        'Out of 9 cross-browser Playwright executions (3 test cases × 3 browser engines), 7 passed and 2 failed. TC001 and TC002 succeeded across Chromium, Firefox, and WebKit, while TC003 failed on Firefox and WebKit because 0 links were counted immediately after domcontentloaded despite links appearing in the captured accessibility snapshot.',
      recommendations: [
        'Inspect Firefox and WebKit DOM/network timing and wait explicitly for expected link elements or load state before counting links (without relaxing the assertion).',
        'Enforce non-null HTTP response assertion in TC001 and record final URL/status per browser.',
        'Upgrade TC002 assertions to verify specific SIAKAD UI elements (e.g., Username/Password fields and Login button) instead of generic character count > 0.',
      ],
    },
    codeSnippet: {
      filename: 'tests/siakad.spec.ts',
      language: 'typescript',
      code: `import { test, expect } from '@playwright/test';

const URL = 'https://siakad.polinema.ac.id/beranda';

test.describe('Testing Website SIAKAD Polinema', () => {
  test('TC001 - Membuka halaman beranda', async ({ page }) => {
    const response = await page.goto(URL, {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });
    if (response) {
      console.log('HTTP Status:', response.status());
      expect(response.status()).toBeLessThan(400);
    }
    await expect(page.locator('body')).toBeVisible();
  });

  test('TC002 - Memastikan halaman memiliki konten', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const content = await page.locator('body').innerText();
    expect(content.trim().length).toBeGreaterThan(0);
  });

  test('TC003 - Memeriksa link navigasi', async ({ page }) => {
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const links = page.getByRole('link');
    const totalLinks = await links.count();
    expect(totalLinks).toBeGreaterThan(0);
  });
});`,
    },
    evidenceGallery: [
      {
        src: '/qa-evidence/siakad-terminal-run.png',
        caption: 'Playwright CLI execution showing Chromium pass and Firefox/WebKit TC003 failure output.',
      },
      {
        src: '/qa-evidence/siakad-error-detail.png',
        caption: 'Detailed assertion failure stack trace at tests/siakad.spec.ts:48 (Expected > 0, Received 0).',
      },
      {
        src: '/qa-evidence/siakad-spec-1.png',
        caption: 'TypeScript implementation for TC001 and TC002 in tests/siakad.spec.ts.',
      },
      {
        src: '/qa-evidence/siakad-spec-2.png',
        caption: 'TypeScript implementation for TC003 navigation link verification.',
      },
    ],
  },
  {
    slug: 'api-testing-postman',
    order: 'PROJECT 02',
    title: 'REST API Testing (Postman)',
    shortTitle: 'REST API Testing with Postman',
    tagline:
      'Structured API testing documentation template for RESTful endpoints using Postman — currently marked as a planned placeholder pending collection export and execution logs.',
    category: 'API Testing (Postman) · TODO Placeholder',
    tools: ['Postman', 'REST API', 'JSON Schema', 'HTTP Status Validation'],
    statusBadge: 'TODO · Placeholder (Pending Execution Evidence)',
    isPlaceholder: true,
    thumbnail: '/qa-evidence/api-testing-concept.jpg',
    overview:
      'TODO: No executed Postman test collection or Newman execution report is published in the workspace yet. This section serves as a structured placeholder demonstrating how REST API verification (HTTP methods, request/response payloads, status code assertions, and positive/negative cases) will be documented once the Postman collection is finalized and executed.',
    objectives: [
      'Validate HTTP method behavior across CRUD and authentication endpoints (GET, POST, PUT/PATCH, DELETE).',
      'Verify response status codes (200, 201, 400, 401, 404, 422) and JSON payload structure against API contracts.',
      'Execute both positive (valid payload/auth) and negative (missing fields, invalid types, unauthorized access) test cases.',
      '[TODO] Attach exported Postman Collection JSON and execution screenshots once executed.',
    ],
    applicationUnderTest: {
      name: 'TODO — Target REST API Service (e.g., Laravel Sanctum / AgeLens / Todo API)',
      type: 'RESTful Web Service (JSON over HTTP)',
      description:
        'Placeholder for API under test. Target base URL, OpenAPI/Swagger specification, and Postman environment variables will be linked upon collection execution.',
      urlOrRepo: 'TODO — Repository & Postman Collection link pending',
    },
    testingScope: {
      inScope: [
        'HTTP Methods verification (GET, POST, PUT/PATCH, DELETE)',
        'Request headers, authentication tokens, and JSON body validation',
        'Response status code, schema keys, and error message assertions',
        'Positive and negative boundary input test scenarios',
      ],
      outOfScope: [
        'Load / stress performance benchmarking (k6 / JMeter)',
        'Fabricated or unexecuted response metrics (strictly omitted)',
      ],
    },
    testEnvironment: [
      { label: 'API Client', value: 'Postman (Collection & Test Scripts)' },
      { label: 'Protocol', value: 'HTTP / HTTPS (REST JSON)' },
      { label: 'Environment', value: 'TODO — Local / Staging Base URL' },
      { label: 'Execution Status', value: 'Not Yet Executed (Placeholder)' },
    ],
    testScenarios: [
      {
        id: 'API-SC-01',
        title: 'Positive Request & Status Code 200/201 Validation',
        objective: 'Verify valid requests return expected 2xx status codes and accurate JSON response fields.',
      },
      {
        id: 'API-SC-02',
        title: 'Authentication & Authorization Check (401/403)',
        objective: 'Ensure protected endpoints reject missing, malformed, or unauthorized Bearer/session credentials.',
      },
      {
        id: 'API-SC-03',
        title: 'Negative Payload & Validation Error Handling (400/422)',
        objective: 'Verify invalid payloads, missing required fields, and invalid resource IDs (404) return structured error responses.',
      },
    ],
    testCases: [
      {
        id: 'API-TC-01',
        scenario: '[TODO] GET resource list with valid headers',
        testSteps: [
          'Configure base URL and authorization headers in Postman environment.',
          'Send GET request to target collection endpoint.',
          'Inspect HTTP status code and JSON array structure.',
        ],
        expectedResult: 'Status 200 OK with valid JSON data structure.',
        actualResult: 'TODO — Pending Postman collection execution.',
        status: 'Planned (TODO)',
      },
      {
        id: 'API-TC-02',
        scenario: '[TODO] POST create resource with valid payload (Positive)',
        testSteps: [
          'Attach valid JSON payload to POST request body.',
          'Send request and validate response body & status code.',
        ],
        expectedResult: 'Status 201 Created and persisted resource ID returned.',
        actualResult: 'TODO — Pending Postman collection execution.',
        status: 'Planned (TODO)',
      },
      {
        id: 'API-TC-03',
        scenario: '[TODO] POST create resource with invalid/empty fields (Negative)',
        testSteps: [
          'Send POST request with missing required fields or invalid data types.',
          'Verify validation error status and field-level error message.',
        ],
        expectedResult: 'Status 400 Bad Request or 422 Unprocessable Entity with validation errors.',
        actualResult: 'TODO — Pending Postman collection execution.',
        status: 'Planned (TODO)',
      },
      {
        id: 'API-TC-04',
        scenario: '[TODO] Access protected endpoint without token (Negative)',
        testSteps: [
          'Clear Authorization header / session cookie.',
          'Send request to authenticated endpoint.',
        ],
        expectedResult: 'Status 401 Unauthorized without exposing sensitive stack trace.',
        actualResult: 'TODO — Pending Postman collection execution.',
        status: 'Planned (TODO)',
      },
    ],
    apiSpecAreas: [
      {
        method: 'GET',
        area: 'Resource Listing & Single Item Retrieval',
        validationFocus: '200 OK / 404 Not Found, pagination & schema fields',
        status: 'TODO',
      },
      {
        method: 'POST',
        area: 'Resource Creation & Auth Endpoints',
        validationFocus: '201 Created / 400 / 422 validation & duplicate handling',
        status: 'TODO',
      },
      {
        method: 'PUT',
        area: 'Resource Update & Ownership Check',
        validationFocus: '200 OK / 403 Forbidden / 422 invalid field checks',
        status: 'TODO',
      },
      {
        method: 'DELETE',
        area: 'Resource Deletion & Idempotency',
        validationFocus: '200/204 status & subsequent 404 verification',
        status: 'TODO',
      },
    ],
    executionResults: {
      executedAt: 'Not yet executed (TODO)',
      commandOrMethod: 'Postman Collection Runner (Planned)',
      summaryStats: [
        { label: 'Execution Status', value: 'TODO Placeholder', tone: 'warning' },
        { label: 'Planned Cases', value: '4 Template Cases', tone: 'neutral' },
        { label: 'Actual Pass Rate', value: 'N/A (Not Executed)', tone: 'neutral' },
      ],
      notes: [
        'Per content integrity guidelines, no fictional API test results, response timings, or pass percentages are reported here.',
        'Once Postman tests are run against a live backend (e.g., AgeLens Laravel API or Todo Sanctum API), real screenshots and Newman/Postman summaries will replace these TODO markers.',
      ],
    },
    bugReports: [],
    testSummary: {
      conclusion:
        'This API Testing case study is currently an honest structural placeholder. All test scenarios cover standard REST API validation practices (HTTP methods, status codes, positive/negative payloads, auth boundaries), awaiting actual Postman execution evidence.',
      recommendations: [
        'Export the Postman collection JSON and environment template once API tests are executed.',
        'Attach Postman Test Results tab screenshots showing assertions and response times.',
      ],
    },
  },
  {
    slug: 'lokachara-manual-testing',
    order: 'PROJECT 03',
    title: 'Manual Functional Testing — Lokachara',
    shortTitle: 'Lokachara Manual Black Box Testing',
    tagline:
      'Black Box functional testing and business-rule verification for Lokachara, a Laravel-based East Java tourism booking and management platform.',
    category: 'Manual Functional Testing (Black Box)',
    tools: ['Black Box Testing', 'Test Plan & Scenarios', 'Laravel 12', 'Filament v4', 'MySQL', 'PHPUnit Feature Tests'],
    statusBadge: 'Verified (Black Box Report + 9 PHPUnit Feature Checks)',
    repoUrl: 'https://github.com/qulbiazz/trip_web',
    thumbnail: '/doc-project/lokachara-travel.png',
    overview:
      'Functional Black Box Testing documented in Chapter 5 of the Lokachara Final PBL Report (disseminated 10 June 2026) and supported by Laravel Feature Tests in the trip_web repository. Testing validated customer-facing booking workflows (real-time seat availability, guest checkout, conditional Bromo pickup address, invoice download) and administrative operations (login, destination/schedule CRUD, booking verification, and email confirmation).',
    objectives: [
      'Ensure all customer and admin functional requirements in the Software Requirements Specification (SKPL) operate accurately.',
      'Validate booking edge cases including seat capacity limits, cancelled schedules, promo percentage discounts, and conditional Gunung Bromo pickup fields.',
      'Verify responsive UI behavior across desktop and smartphone viewports and stability of confirmation email delivery.',
      'Identify defects during user simulation, verify fixes, and re-test system stability.',
    ],
    applicationUnderTest: {
      name: 'Lokachara — Tourism Travel Booking System (trip_web)',
      type: 'Web Application (Laravel 12 + Filament v4 + MySQL)',
      description:
        'Information and online reservation platform for East Java travel packages (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang) featuring guest checkout and an admin management dashboard.',
      urlOrRepo: 'https://github.com/qulbiazz/trip_web',
    },
    testingScope: {
      inScope: [
        'Destination catalog exploration & detail views (/destinasi/{id})',
        'Real-time departure schedule & remaining seat count validation',
        'Guest checkout booking form (/booking/{jadwal}), promo discount calculation, and invoice view/download',
        'Business rule enforcement: exceeding seat quota, cancelled schedule blocking, and mandatory pickup address for Bromo packages',
        'Admin dashboard authentication, CRUD operations, and booking confirmation email trigger',
      ],
      outOfScope: [
        'Automated payment gateway integration (explicitly out of project scope; payment verification is simulated/manual)',
        'Playwright E2E tests for trip_web business flows (existing e2e/example.spec.ts only tested playwright.dev)',
      ],
    },
    testEnvironment: [
      { label: 'Backend & Admin', value: 'Laravel 12 (PHP 8.2+), Filament v4' },
      { label: 'Frontend', value: 'Blade, HTML, CSS, JavaScript, Tailwind CSS' },
      { label: 'Database', value: 'MySQL (Local Laragon server)' },
      { label: 'Manual Method', value: 'Black Box Testing (Developers & Simulated Users)' },
      { label: 'Automated Companion', value: 'PHPUnit 11 (tests/Feature/BookingTest.php & StatsOverviewWidgetTest.php)' },
      { label: 'Report Date', value: '10 June 2026 (LOKACHARA_LAPORAN AKHIR PBL)' },
    ],
    testScenarios: [
      {
        id: 'LOKA-SC-01',
        title: 'Destination Catalog & Real-Time Seat Availability',
        objective: 'Verify visitors can browse tour packages and view accurate remaining seats before booking.',
      },
      {
        id: 'LOKA-SC-02',
        title: 'Guest Checkout Booking & Conditional Validations',
        objective: 'Verify guest reservation flow, seat quota decrement, promo calculation, and Bromo pickup address requirement.',
      },
      {
        id: 'LOKA-SC-03',
        title: 'Negative Boundary & Schedule Status Blocking',
        objective: 'Verify system blocks bookings exceeding remaining seats or targeting cancelled schedules.',
      },
      {
        id: 'LOKA-SC-04',
        title: 'Admin Login, CRUD, Verification & Invoice/Email',
        objective: 'Verify admin authentication, destination/schedule CRUD, booking cancellation seat restoration, and confirmation email delivery.',
      },
    ],
    testCases: [
      {
        id: 'LOKA-TC-01',
        scenario: 'Browse destination catalog & check schedule seat availability',
        testSteps: [
          'Open homepage (/) and navigate to a destination detail page (/destinasi/{id}).',
          'Inspect listed departure schedules and remaining seat counts.',
        ],
        expectedResult: 'Destination details, itinerary, and real-time remaining seats render accurately.',
        actualResult: 'Verified in Black Box Testing (Bab 5.2): Catalog (Bromo, Ijen, Tumpak Sewu, Gili Ketapang) & real-time seats functioned as expected.',
        status: 'Verified (Black Box)',
      },
      {
        id: 'LOKA-TC-02',
        scenario: 'Guest checkout booking decrements remaining seats & redirects to invoice',
        testSteps: [
          'Open /booking/{jadwal} for an available schedule (e.g., 10 seats).',
          'Submit valid customer details (name, email, phone, 3 participants).',
          'Observe redirect and remaining seat count.',
        ],
        expectedResult: 'Booking saved with status "pending", total calculated accurately, seats decremented (10 → 7), redirected to invoice.',
        actualResult: 'Verified in Black Box Testing and confirmed by PHPUnit BookingTest::test_booking_creation_decrements_seats.',
        status: 'Verified (Black Box)',
      },
      {
        id: 'LOKA-TC-03',
        scenario: 'Conditional Bromo pickup address validation (Negative & Positive)',
        testSteps: [
          'Select a destination containing "Bromo" in its name.',
          'Attempt booking without alamat_penjemputan (Negative), then retry with valid pickup address (Positive).',
        ],
        expectedResult: 'Submission without pickup address returns validation error; submission with pickup address succeeds and redirects to invoice.',
        actualResult: 'Confirmed via BookingTest::test_booking_creation_with_bromo_requires_pickup_address & succeeds_with_pickup_address.',
        status: 'Verified (Black Box)',
      },
      {
        id: 'LOKA-TC-04',
        scenario: 'Reject booking exceeding remaining seats or on cancelled schedule (Negative)',
        testSteps: [
          'Attempt to book 11 seats on a schedule with quota 10.',
          'Attempt to book a schedule whose status is "dibatalkan".',
        ],
        expectedResult: 'Both attempts are blocked with validation/session error messages and 0 booking rows created.',
        actualResult: 'Confirmed via BookingTest::test_cannot_book_exceeding_seats & test_cannot_book_cancelled_schedule.',
        status: 'Verified (Black Box)',
      },
      {
        id: 'LOKA-TC-05',
        scenario: 'Admin CRUD, booking verification, cancellation seat restore & email notification',
        testSteps: [
          'Log in to Filament admin dashboard with valid credentials.',
          'Perform CRUD on destinations/schedules and verify a pending booking / cancel a booking.',
          'Check seat restoration on cancellation and email confirmation delivery.',
        ],
        expectedResult: 'CRUD persists cleanly, cancelled booking restores seats, and confirmation email sends without noticeable UI lag.',
        actualResult:
          'Initial test found minor mobile UI layout issue and email send delay; after fixes & Laravel queue setup, re-testing confirmed stable behavior.',
        status: 'Verified (Black Box)',
        notes: 'TODO: Formal step-by-step manual test log sheet with individual execution timestamps was summarized narratively in the PBL PDF rather than stored as a separate spreadsheet.',
      },
    ],
    executionResults: {
      executedAt: 'May – June 2026 (PBL Phase & Final Report Disseminated 10 June 2026)',
      commandOrMethod: 'Manual Black Box Testing (User & Admin simulation) + PHPUnit Feature Tests (php artisan test)',
      summaryStats: [
        { label: 'Critical Defects', value: '0 Found', tone: 'success' },
        { label: 'Minor Defects Logged', value: '2 (Resolved & Re-tested)', tone: 'warning' },
        { label: 'PHPUnit Feature Tests', value: '9 Test Methods in Repo', tone: 'neutral' },
        { label: 'Formal Manual TC Sheet', value: 'TODO (Narrative Summary in PDF)', tone: 'neutral' },
      ],
      notes: [
        'Black Box Testing results are cited directly from Chapter 5 (Hasil Pengujian) of LOKACHARA_LAPORAN AKHIR PBL.pdf.',
        'Two minor issues identified during testing (smartphone UI mismatch and email sending delay) were fixed and re-verified before final dissemination.',
        'Note: A separate Playwright setup (e2e/example.spec.ts) in the repo tested the Playwright documentation page rather than Lokachara flows, so it is intentionally not claimed as Lokachara E2E coverage.',
      ],
    },
    bugReports: [
      {
        bugId: 'BUG-LOKA-001',
        title: 'UI layout inconsistency on certain smartphone screen sizes',
        module: 'Frontend Responsive Interface (Public Booking & Catalog Views)',
        severity: 'Low',
        priority: 'Medium',
        status: 'Resolved',
        stepsToReproduce: [
          'Open Lokachara public catalog and booking form on narrower smartphone viewports.',
          'Inspect element alignment and spacing across destination cards and form controls.',
        ],
        expectedResult: 'All UI components align cleanly without overflow or layout misalignment across mobile viewports.',
        actualResult: 'Minor UI layout mismatches were observed on certain smartphone screen sizes during initial Black Box Testing (Bab 5.2).',
        evidence: 'Documented in LOKACHARA_LAPORAN AKHIR PBL.pdf (Bab 5.2 Hasil Pengujian) — fixed in Tailwind layout adjustments and re-tested stable.',
      },
      {
        bugId: 'BUG-LOKA-002',
        title: 'Noticeable delay when triggering confirmation email notification',
        module: 'Guest Checkout / Admin Verification Email Notification (SMTP)',
        severity: 'Low',
        priority: 'Medium',
        status: 'Resolved',
        stepsToReproduce: [
          'Submit a booking or verify booking status in the admin dashboard to trigger customer confirmation email.',
          'Measure response latency during synchronous SMTP delivery.',
        ],
        expectedResult: 'Confirmation flow responds promptly without blocking the user or admin interface.',
        actualResult: 'Minor delay occurred during email transmission prior to background processing optimization (Bab 4.3 & 5.2).',
        evidence: 'Documented in LOKACHARA_LAPORAN AKHIR PBL.pdf (Bab 4.3 & 5.2) — resolved via Laravel background queue processing and verified stable.',
      },
    ],
    testSummary: {
      conclusion:
        'Manual Black Box Testing confirmed zero critical defects across Lokachara core customer and admin workflows. Both minor issues discovered during user simulation (mobile viewport UI alignment and email delivery delay) were resolved and re-tested prior to final project dissemination on 10 June 2026.',
      recommendations: [
        'TODO: Export a granular per-case manual test execution sheet with screenshot attachments for each individual test case.',
        'Replace the sample e2e/example.spec.ts spec with dedicated Playwright E2E scripts covering /destinasi, /booking, and /admin flows.',
      ],
    },
    evidenceGallery: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Lokachara public landing page and destination catalog interface.',
      },
    ],
  },
]

const qaProjectsId: QAProject[] = [
  {
    ...qaProjectsEn[0],
    shortTitle: 'SIAKAD Automated E2E Testing',
    tagline:
      'Pengujian otomatis lintas-browser end-to-end menggunakan Playwright dan TypeScript pada Sistem Informasi Akademik (SIAKAD) Politeknik Negeri Malang.',
    category: 'Automated Testing (Playwright + TypeScript)',
    statusBadge: 'Dieksekusi · 7/9 Eksekusi Browser Lulus',
    overview:
      'Proyek pengujian browser otomatis untuk mata kuliah Penjaminan Mutu Perangkat Lunak menggunakan Playwright Test dan TypeScript. Test suite memverifikasi ketersediaan halaman, rendering konten teks, dan keberadaan tautan navigasi pada portal SIAKAD Politeknik Negeri Malang di mesin Chromium, Firefox, dan WebKit.',
    objectives: [
      'Memverifikasi halaman beranda SIAKAD terbuka dengan respons HTTP valid (< 400) dan elemen body terlihat.',
      'Memastikan konten teks yang dirender pada DOM tidak kosong di lintas mesin browser.',
      'Memeriksa konsistensi deteksi tautan navigasi menggunakan locator semantik role "link".',
      'Mendokumentasikan hasil eksekusi aktual, konteks kegagalan, serta analisis akar masalah secara objektif.',
    ],
    applicationUnderTest: {
      name: 'SIAKAD Politeknik Negeri Malang',
      type: 'Sistem Informasi Akademik Berbasis Web',
      description:
        'Portal informasi akademik resmi mahasiswa dan staf Politeknik Negeri Malang yang menyediakan akses login, pengumuman akademik, dan tautan mekanisme pembayaran.',
      urlOrRepo: 'https://siakad.polinema.ac.id/beranda',
    },
    testingScope: {
      inScope: [
        'Ketersediaan halaman beranda & status HTTP (< 400) bila objek respons tersedia (TC001)',
        'Pemeriksaan teks konten melalui panjang innerText() body > 0 (TC002)',
        'Verifikasi jumlah elemen tautan navigasi melalui getByRole("link") di Chromium, Firefox, dan WebKit (TC003)',
      ],
      outOfScope: [
        'Alur login mahasiswa/dosen dengan kredensial aktif',
        'Pengujian transaksional KRS/KHS atau modifikasi data basis data',
        'Emulasi viewport mobile (masih dinonaktifkan di playwright.config.ts)',
      ],
    },
    testScenarios: [
      {
        id: 'SC-01',
        title: 'Ketersediaan Beranda & Visibilitas Body',
        objective: 'Memastikan https://siakad.polinema.ac.id/beranda merespons tanpa error 4xx/5xx dan menampilkan <body>.',
      },
      {
        id: 'SC-02',
        title: 'Verifikasi Konten Teks Halaman',
        objective: 'Memastikan halaman beranda SIAKAD memuat teks yang terbaca dan tidak kosong.',
      },
      {
        id: 'SC-03',
        title: 'Deteksi Tautan Navigasi Lintas Browser',
        objective: 'Memastikan tautan navigasi terdeteksi melalui role aksesibilitas "link" di Chromium, Firefox, dan WebKit.',
      },
    ],
    testCases: [
      {
        id: 'TC001',
        scenario: 'Membuka halaman beranda',
        testSteps: [
          'Buka https://siakad.polinema.ac.id/beranda dengan waitUntil: "domcontentloaded" dan timeout 60000ms.',
          'Catat status HTTP jika response tersedia lalu uji response.status() < 400.',
          'Pastikan page.locator("body") terlihat.',
        ],
        expectedResult: 'Status HTTP < 400 dan elemen body terlihat pada seluruh 3 browser.',
        actualResult: 'Lulus pada Chromium, Firefox, dan WebKit (3/3 lulus; HTTP 200 tercatat).',
        status: 'Passed',
        notes: 'Catatan: Pada salah satu eksekusi headed sebelumnya, TC001 di Firefox sempat gagal toBeVisible(), sedangkan eksekusi laporan formal 05 Nov 2026 lulus 3/3.',
      },
      {
        id: 'TC002',
        scenario: 'Memastikan halaman memiliki konten',
        testSteps: [
          'Buka https://siakad.polinema.ac.id/beranda (waitUntil: "domcontentloaded").',
          'Ambil teks menggunakan page.locator("body").innerText().',
          'Uji content.trim().length > 0.',
        ],
        expectedResult: 'Panjang teks body yang di-trim lebih dari 0 di semua browser.',
        actualResult: 'Lulus di Chromium (188 karakter), Firefox (178 karakter), dan WebKit (187 karakter) — 3/3 lulus.',
        status: 'Passed',
      },
      {
        id: 'TC003',
        scenario: 'Memeriksa link navigasi',
        testSteps: [
          'Buka https://siakad.polinema.ac.id/beranda (waitUntil: "domcontentloaded").',
          'Hitung tautan menggunakan page.getByRole("link").count().',
          'Uji totalLinks > 0.',
        ],
        expectedResult: 'Minimal 1 tautan navigasi terdeteksi (totalLinks > 0) di Chromium, Firefox, dan WebKit.',
        actualResult:
          'Chromium: Lulus (3 tautan). Firefox: Gagal (0 tautan). WebKit: Gagal (0 tautan). Exit code 1.',
        status: 'Failed',
        notes: 'Snapshot konteks kegagalan tersimpan di test-results-laporan/.../error-context.md.',
      },
    ],
    executionResults: {
      executedAt: '05 November 2026, 07:00 WIB',
      commandOrMethod: 'npm exec playwright -- test --grep "TC00" --reporter=list --output=test-results-laporan',
      summaryStats: [
        { label: 'Total Eksekusi', value: '9 (3 kasus × 3 browser)', tone: 'neutral' },
        { label: 'Lulus', value: '7', tone: 'success' },
        { label: 'Gagal', value: '2 (TC003 Firefox & WebKit)', tone: 'danger' },
        { label: 'Kode Keluar', value: '1 (Gagal)', tone: 'warning' },
      ],
      browserMatrix: [
        {
          caseId: 'TC001 — Membuka Beranda',
          chromium: 'Lulus',
          firefox: 'Lulus',
          webkit: 'Lulus',
          summary: '3/3 Lulus',
        },
        {
          caseId: 'TC002 — Konten Halaman',
          chromium: 'Lulus (188 karakter)',
          firefox: 'Lulus (178 karakter)',
          webkit: 'Lulus (187 karakter)',
          summary: '3/3 Lulus',
        },
        {
          caseId: 'TC003 — Link Navigasi',
          chromium: 'Lulus (3 tautan)',
          firefox: 'Gagal (0 tautan)',
          webkit: 'Gagal (0 tautan)',
          summary: '1/3 Lulus',
        },
      ],
      notes: [
        'Status keseluruhan suite TIDAK LULUS (Exit code 1) karena TC003 gagal di Firefox dan WebKit.',
        'TC001 hanya memeriksa status HTTP bila objek response ada; jika navigasi tidak mengembalikan response, tes tetap lulus selama body terlihat.',
        'TC002 baru memvalidasi teks tidak kosong (> 0 karakter), belum memverifikasi elemen penanda SIAKAD yang spesifik.',
      ],
    },
    bugReports: [
      {
        bugId: 'BUG-SIAKAD-001',
        title: 'Locator link navigasi mengembalikan 0 elemen pada Firefox dan WebKit saat domcontentloaded',
        module: 'Navigasi Beranda & Kesiapan DOM Lintas Browser (siakad.polinema.ac.id/beranda)',
        severity: 'Medium',
        priority: 'Medium',
        status: 'Needs Investigation',
        stepsToReproduce: [
          'Jalankan suite Playwright ke https://siakad.polinema.ac.id/beranda menggunakan tests/siakad.spec.ts.',
          'Pada TC003, panggil await page.goto(URL, { waitUntil: "domcontentloaded", timeout: 60000 }).',
          'Langsung eksekusi await page.getByRole("link").count() pada Chromium, Firefox, dan WebKit.',
        ],
        expectedResult:
          'Ketiga browser mendeteksi minimal 1 tautan (Chromium mendeteksi 3 tautan: PEMBAYARAN DAFTAR ULANG, LIHAT MEKANISME, Lupa Password?).',
        actualResult:
          'Chromium menghasilkan 3 tautan (Lulus), sedangkan Firefox dan WebKit menghasilkan 0 tautan (Gagal: Expected > 0, Received 0), padahal snapshot error-context.md memperlihatkan tautan sudah muncul di DOM.',
        evidence:
          'test-results-laporan/siakad-Testing-Website-SIA-9bfc2-3---Memeriksa-link-navigasi-firefox/error-context.md & log terminal (Exit code 1).',
      },
    ],
    testSummary: {
      conclusion:
        'Dari 9 eksekusi Playwright lintas browser (3 test case × 3 browser), 7 lulus dan 2 gagal. TC001 dan TC002 lulus di seluruh browser, sedangkan TC003 gagal di Firefox dan WebKit karena 0 tautan terhitung sesaat setelah domcontentloaded meski tautan terlihat pada snapshot aksesibilitas.',
      recommendations: [
        'Periksa DOM dan timing pemuatan di Firefox dan WebKit lalu gunakan strategi tunggu elemen yang stabil sebelum menghitung tautan.',
        'Perketat TC001 agar navigasi tanpa objek respons HTTP dianggap gagal serta catat URL akhir tiap browser.',
        'Tingkatkan TC002 untuk memeriksa elemen UI SIAKAD yang bermakna (seperti input Username/Password dan tombol Login).',
      ],
    },
    codeSnippet: qaProjectsEn[0].codeSnippet,
    evidenceGallery: [
      {
        src: '/qa-evidence/siakad-terminal-run.png',
        caption: 'Output terminal CLI Playwright yang memperlihatkan kelulusan Chromium serta kegagalan TC003 di Firefox/WebKit.',
      },
      {
        src: '/qa-evidence/siakad-error-detail.png',
        caption: 'Detail stack trace kegagalan assertion pada tests/siakad.spec.ts:48 (Expected > 0, Received 0).',
      },
      {
        src: '/qa-evidence/siakad-spec-1.png',
        caption: 'Implementasi TypeScript untuk TC001 dan TC002 pada tests/siakad.spec.ts.',
      },
      {
        src: '/qa-evidence/siakad-spec-2.png',
        caption: 'Implementasi TypeScript untuk verifikasi tautan navigasi TC003.',
      },
    ],
  },
  {
    ...qaProjectsEn[1],
    title: 'REST API Testing (Postman)',
    shortTitle: 'REST API Testing dengan Postman',
    tagline:
      'Template dokumentasi pengujian REST API menggunakan Postman — ditandai sebagai placeholder terencana hingga koleksi dan hasil eksekusi tersedia.',
    category: 'API Testing (Postman) · Placeholder TODO',
    statusBadge: 'TODO · Placeholder (Menunggu Bukti Eksekusi)',
    thumbnail: '/qa-evidence/api-testing-concept.jpg',
    overview:
      'TODO: Belum ada koleksi pengujian Postman atau laporan eksekusi Newman di workspace saat ini. Bagian ini berfungsi sebagai placeholder terstruktur untuk memetakan rencana pengujian REST API (metode HTTP, payload request/response, validasi status code, dan skenario positif/negatif) tanpa mengarang hasil eksekusi.',
    objectives: [
      'Memvalidasi perilaku metode HTTP pada endpoint CRUD dan autentikasi (GET, POST, PUT/PATCH, DELETE).',
      'Memverifikasi status code respons (200, 201, 400, 401, 404, 422) serta struktur payload JSON terhadap kontrak API.',
      'Menjalankan skenario pengujian positif (payload & token valid) dan negatif (field kosong, tipe data salah, akses tanpa izin).',
      '[TODO] Melampirkan koleksi Postman JSON beserta tangkapan layar hasil eksekusi setelah pengujian dijalankan.',
    ],
    executionResults: {
      executedAt: 'Belum dijalankan (TODO)',
      commandOrMethod: 'Postman Collection Runner (Direncanakan)',
      summaryStats: [
        { label: 'Status Eksekusi', value: 'Placeholder TODO', tone: 'warning' },
        { label: 'Skenario Rencana', value: '4 Template Kasus', tone: 'neutral' },
        { label: 'Tingkat Kelulusan', value: 'N/A (Belum Dijalankan)', tone: 'neutral' },
      ],
      notes: [
        'Sesuai aturan integritas konten, tidak ada hasil uji API, waktu respons, atau angka kelulusan fiktif yang ditampilkan.',
        'Setelah pengujian Postman dijalankan pada backend aktif (misalnya API Laravel AgeLens atau Todo Sanctum), tangkapan layar dan hasil aktual akan menggantikan penanda TODO ini.',
      ],
    },
    testSummary: {
      conclusion:
        'Studi kasus API Testing ini masih berupa placeholder jujur yang merangkum cakupan standar pengujian REST API (metode HTTP, status code, skenario positif/negatif, dan batas autentikasi) sambil menunggu bukti eksekusi Postman.',
      recommendations: [
        'Ekspor file Postman Collection JSON beserta template environment setelah pengujian dijalankan.',
        'Lampirkan screenshot tab Test Results di Postman yang memuat assertion dan status code aktual.',
      ],
    },
  },
  {
    ...qaProjectsEn[2],
    shortTitle: 'Pengujian Fungsional Manual Lokachara',
    tagline:
      'Pengujian fungsional Black Box dan verifikasi aturan bisnis pada Lokachara, platform pemesanan perjalanan wisata berbasis Laravel.',
    category: 'Manual Functional Testing (Black Box)',
    statusBadge: 'Terverifikasi (Laporan Black Box + 9 Uji Fitur PHPUnit)',
    overview:
      'Pengujian fungsional Black Box yang terdokumentasi pada Bab 5 Laporan Akhir PBL Lokachara (diseminasi 10 Juni 2026) serta didukung Feature Test Laravel pada repositori trip_web. Pengujian memvalidasi alur pemesanan pelanggan (cek kuota kursi real-time, guest checkout, alamat jemput khusus Bromo, unduh invoice) dan operasional admin (login, CRUD destinasi/jadwal, verifikasi pesanan, dan email konfirmasi).',
    objectives: [
      'Memastikan seluruh kebutuhan fungsional pelanggan dan admin pada dokumen SKPL berjalan akurat.',
      'Memvalidasi kasus batas pemesanan seperti melebihi kuota kursi, jadwal dibatalkan, diskon promo persentase, dan validasi alamat jemput Gunung Bromo.',
      'Memeriksa responsivitas UI di perangkat desktop maupun smartphone serta keandalan pengiriman email konfirmasi.',
      'Mengidentifikasi cacat selama simulasi pengguna, memverifikasi perbaikan, dan menguji ulang stabilitas sistem.',
    ],
    applicationUnderTest: {
      name: 'Lokachara — Sistem Informasi Manajemen Booking Travel (trip_web)',
      type: 'Aplikasi Web (Laravel 12 + Filament v4 + MySQL)',
      description:
        'Platform informasi dan reservasi paket wisata Jawa Timur (Gunung Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang) dengan guest checkout dan dasbor manajemen admin.',
      urlOrRepo: 'https://github.com/qulbiazz/trip_web',
    },
    executionResults: {
      executedAt: 'Mei – Juni 2026 (Fase PBL & Laporan Akhir 10 Juni 2026)',
      commandOrMethod: 'Manual Black Box Testing (Simulasi Pengguna & Admin) + PHPUnit Feature Tests (php artisan test)',
      summaryStats: [
        { label: 'Cacat Kritis', value: '0 Ditemukan', tone: 'success' },
        { label: 'Cacat Minor', value: '2 (Diperbaiki & Diuji Ulang)', tone: 'warning' },
        { label: 'Feature Test PHPUnit', value: '9 Metode Uji di Repo', tone: 'neutral' },
        { label: 'Lembar TC Manual Formal', value: 'TODO (Ringkasan Naratif di PDF)', tone: 'neutral' },
      ],
      notes: [
        'Hasil Black Box Testing dikutip langsung dari Bab 5 (Hasil Pengujian) dokumen LOKACHARA_LAPORAN AKHIR PBL.pdf.',
        'Dua kendala minor yang ditemukan selama pengujian (ketidaksesuaian UI smartphone dan delay pengiriman email) telah diperbaiki dan diuji ulang sebelum diseminasi akhir.',
        'Catatan: Pengaturan Playwright terpisah (e2e/example.spec.ts) pada repo tersebut menguji halaman dokumentasi Playwright sehingga tidak diklaim sebagai cakupan E2E Lokachara.',
      ],
    },
    testSummary: {
      conclusion:
        'Pengujian Black Box manual memastikan tidak ada cacat kritis pada alur utama pelanggan maupun admin Lokachara. Dua kendala minor yang ditemukan saat simulasi pengguna (penyesuaian tata letak smartphone dan keterlambatan email) berhasil diperbaiki dan diuji ulang sebelum diseminasi proyek pada 10 Juni 2026.',
      recommendations: [
        'TODO: Menyusun lembar eksekusi test case manual per butir lengkap dengan bukti tangkapan layar setiap skenario.',
        'Mengganti file contoh e2e/example.spec.ts dengan skrip Playwright E2E khusus alur /destinasi, /booking, dan /admin.',
      ],
    },
    evidenceGallery: [
      {
        src: '/doc-project/lokachara-travel.png',
        caption: 'Halaman utama dan katalog destinasi wisata aplikasi web Lokachara.',
      },
    ],
  },
]

const devProjectsEn: DevProject[] = [
  {
    id: 'agelens',
    title: 'AgeLens',
    role: 'Full-Stack & ML Integration Team Member',
    period: '2026 · Semester 5',
    category: 'Machine Learning Web App',
    image: '/doc-project/agelens-overview.jpg',
    repoUrl: 'https://github.com/qulbiazz/AgeLens',
    summary:
      'Face age estimation and child-safe content filtering web application integrating a Next.js 16 frontend, Laravel 13 backend API, and a Python FastAPI ML service using BSIF + LPQ + PCA feature extraction and SVR.',
    architecture: [
      'Next.js 16 + React 19 + Tailwind CSS + MediaPipe frontend for parent dashboard, child mode, and camera/photo upload.',
      'Laravel 13 + PHP 8.3 backend handling session authentication, child profiles, parent_max_access policies, and Scramble OpenAPI docs.',
      'FastAPI Python ML microservice performing face detection (YuNet/Haar), BSIF + LPQ texture extraction, PCA reduction, and SVR age estimation.',
    ],
    workflow: [
      'Parent logs in, creates child profiles, and defines maximum allowed content category (parent_max_access).',
      'Child Mode captures/uploads a facial image and sends it through Laravel to the Bearer-authenticated FastAPI /predict endpoint.',
      'Predicted numeric age is mapped to an age category and filtered server-side using effective_access <= parent_max_access.',
    ],
    techStack: ['Next.js 16', 'TypeScript', 'Laravel 13', 'PHP 8.3', 'FastAPI', 'Python', 'SVR (scikit-learn)', 'Pest'],
    qaRelevance:
      'Reinforced understanding of API contracts, server-side authorization boundaries (fail-closed policy), negative input handling (no face / invalid image), and integration testing across 3 decoupled services.',
  },
  {
    id: 'lokachara',
    title: 'Lokachara',
    role: 'Project Manager & QA Contributor',
    period: '2026 · Semester 4 PBL',
    category: 'Laravel Tourism Booking System',
    image: '/doc-project/lokachara-travel.png',
    repoUrl: 'https://github.com/qulbiazz/trip_web',
    summary:
      'Laravel 12 and Filament v4 web information system built to digitize East Java tour package reservations, real-time seat quota tracking, guest checkout, and automated invoice/email workflows.',
    architecture: [
      'Public booking flow with Blade + Tailwind CSS for destination browsing, schedule selection, and guest reservation.',
      'Filament v4 admin panel for destination, departure schedule, promo code, and booking status management.',
      'MySQL relational schema enforcing atomic seat quota updates, promo calculations, and cancellation seat restoration.',
    ],
    workflow: [
      'Visitor explores curated East Java destinations (Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang) and checks live remaining seats.',
      'Guest completes reservation form (with conditional pickup address for Bromo packages and optional promo code).',
      'System generates HTML downloadable invoice, processes verification via admin dashboard, and dispatches queued SMTP confirmation email.',
    ],
    techStack: ['Laravel 12', 'PHP 8.2+', 'Filament v4', 'MySQL', 'Tailwind CSS', 'PHPUnit 11'],
    qaRelevance:
      'Authored and coordinated Black Box Testing against SKPL requirements, validated edge cases (over-capacity, cancelled schedules, conditional fields), and tracked defect fixes before release.',
  },
  {
    id: 'inlet',
    title: 'InLET POLINEMA',
    role: 'Project Manager & System Analyst',
    period: '2025 · Semester 3 PBL',
    category: 'PHP & PostgreSQL Information System',
    image: '/doc-project/inlet-profile.png',
    repoUrl: 'https://github.com/qulbiazz/KEL6_PBL_LAB_IS',
    summary:
      'Official web profile and internal backoffice management portal for the Information and Learning Engineering Technology (InLET) Laboratory at State Polytechnic of Malang, powered by PHP and PostgreSQL.',
    architecture: [
      'Dual-interface architecture combining a public laboratory showcase with an authenticated admin backoffice dashboard.',
      'Native OOP PHP backend with PDO PostgreSQL (pgsql) database connection, PHPMailer, and PhpSpreadsheet export.',
      'Modules covering research showcases, lab member directory, equipment/room borrowing, attendance logs, and guestbook.',
    ],
    workflow: [
      'Public users browse InLET research products, news, gallery, team profiles, and submit guestbook or borrowing inquiries.',
      'Administrators log in to manage research items, carousel banners, member records, and export attendance logs to spreadsheets.',
    ],
    techStack: ['PHP', 'PostgreSQL (PDO)', 'Tailwind CSS', 'PHPMailer', 'PhpSpreadsheet', 'GitHub'],
    qaRelevance:
      'Managed WBS, requirement traceability, and Black Box bug fixing lists (carousel link mapping, missing detail pages, active navbar states) to verify deliverable completeness.',
  },
]

const devProjectsId: DevProject[] = [
  {
    ...devProjectsEn[0],
    role: 'Anggota Tim Full-Stack & Integrasi ML',
    category: 'Aplikasi Web Machine Learning',
    summary:
      'Aplikasi web estimasi usia wajah dan penyaringan konten aman untuk anak yang mengintegrasikan frontend Next.js 16, API backend Laravel 13, dan layanan ML Python FastAPI menggunakan ekstraksi fitur BSIF + LPQ + PCA serta SVR.',
    architecture: [
      'Frontend Next.js 16 + React 19 + Tailwind CSS + MediaPipe untuk dasbor orang tua, child mode, dan unggah/kamera wajah.',
      'Backend Laravel 13 + PHP 8.3 untuk autentikasi sesi, profil anak, kebijakan parent_max_access, dan dokumentasi OpenAPI Scramble.',
      'Microservice ML Python FastAPI untuk deteksi wajah (YuNet/Haar), ekstraksi tekstur BSIF + LPQ, reduksi PCA, dan prediksi usia SVR.',
    ],
    workflow: [
      'Orang tua login, membuat profil anak, dan menentukan batas kategori konten maksimum (parent_max_access).',
      'Child Mode mengambil/mengunggah foto wajah lalu dikirim melalui Laravel ke endpoint FastAPI /predict berautentikasi Bearer token.',
      'Hasil estimasi usia numerik dipetakan ke kategori usia dan difilter di sisi server dengan aturan effective_access <= parent_max_access.',
    ],
    qaRelevance:
      'Memperkuat pemahaman tentang kontrak API, otorisasi sisi server (fail-closed policy), penanganan input negatif (tanpa wajah / citra rusak), dan integration testing antar 3 layanan terpisah.',
  },
  {
    ...devProjectsEn[1],
    role: 'Project Manager & Kontributor QA',
    category: 'Sistem Pemesanan Travel Laravel',
    summary:
      'Sistem informasi web berbasis Laravel 12 dan Filament v4 untuk mendigitalkan reservasi paket wisata Jawa Timur, pemantauan sisa kursi real-time, guest checkout, serta alur invoice dan email konfirmasi otomatis.',
    architecture: [
      'Alur pemesanan publik dengan Blade + Tailwind CSS untuk katalog destinasi, pemilihan jadwal, dan reservasi tanpa login.',
      'Panel admin Filament v4 untuk pengelolaan destinasi, jadwal keberangkatan, kode promo, dan verifikasi status pesanan.',
      'Skema relasional MySQL yang menjaga pengurangan kuota kursi atomik, kalkulasi promo, dan pengembalian kursi saat pembatalan.',
    ],
    workflow: [
      'Pengunjung menjelajahi destinasi Jawa Timur (Bromo, Kawah Ijen, Tumpak Sewu, Gili Ketapang) dan mengecek sisa kursi secara langsung.',
      'Pelanggan mengisi formulir reservasi (dengan validasi alamat jemput khusus paket Bromo dan kode promo opsional).',
      'Sistem menghasilkan invoice HTML yang dapat diunduh, memfasilitasi verifikasi admin, dan mengirim email konfirmasi melalui antrean SMTP.',
    ],
    qaRelevance:
      'Menyusun dan mengoordinasikan Black Box Testing terhadap dokumen SKPL, memvalidasi kasus batas (melebihi kuota, jadwal batal, field kondisional), dan mengawal perbaikan bug sebelum rilis.',
  },
  {
    ...devProjectsEn[2],
    role: 'Project Manager & Analis Sistem',
    category: 'Sistem Informasi PHP & PostgreSQL',
    summary:
      'Portal profil resmi dan sistem backoffice internal untuk Laboratorium Information and Learning Engineering Technology (InLET) Politeknik Negeri Malang berbasis PHP dan PostgreSQL.',
    architecture: [
      'Arsitektur ganda yang memisahkan etalase publik laboratorium dengan dasbor admin backoffice terautentikasi.',
      'Backend PHP OOP dengan koneksi PDO PostgreSQL (pgsql), PHPMailer, dan ekspor data melalui PhpSpreadsheet.',
      'Modul meliputi katalog riset, profil tim, peminjaman alat/ruang, log presensi mahasiswa, dan buku tamu.',
    ],
    workflow: [
      'Pengunjung publik melihat profil riset InLET, berita, galeri, anggota lab, serta mengisi buku tamu.',
      'Administrator login untuk mengelola konten portofolio, banner carousel, data anggota, serta mengekspor log presensi.',
    ],
    qaRelevance:
      'Mengelola WBS, kesesuaian kebutuhan pengguna, dan daftar bug fixing Black Box (tautan banner, halaman detail produk/berita, serta state navbar aktif).',
  },
]

export function getQAProjects(lang: Language): QAProject[] {
  return lang === 'id' ? qaProjectsId : qaProjectsEn
}

export function getQAProjectBySlug(slug: string, lang: Language): QAProject | undefined {
  return getQAProjects(lang).find((p) => p.slug === slug)
}

export function getDevProjects(lang: Language): DevProject[] {
  return lang === 'id' ? devProjectsId : devProjectsEn
}
