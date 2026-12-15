# DsaWebApp

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 19.2.0.

## Fonts

The UI uses **Google Sans Flex** (sans) and **Google Sans Code** (mono). They are
self-hosted through npm via Fontsource, so the app makes no external font CDN
requests at runtime.

- Packages: `@fontsource-variable/google-sans-flex`, `@fontsource-variable/google-sans-code`
- Imported in `src/styles.css` (`opsz.css` and `wght.css`, variable weight range 300–700+)
- Family tokens live in `src/theme.css` (`--dsna-font-sans`, `--dsna-font-mono`)
- Both fonts are licensed under the [SIL Open Font License 1.1](https://openfontlicense.org)

To change a font, install another Fontsource package, import its CSS in
`src/styles.css`, and update the `--dsna-font-*` token with the family name
declared in that package's CSS (variable packages usually append ` Variable`).

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
