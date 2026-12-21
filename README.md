# PoonamKumawat

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 17.3.4.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.

## Editing content

All site copy lives in `src/app/data/`:

- `profiles.data.ts` — what the Software Engineer / Product Management switch changes: headline, intro, work and skills
- `experience.data.ts` — the single experience timeline, with separate engineering and product points per entry
- `site.data.ts` — shared details: about text, navigation, contact links, resume files, education, achievements
- `engineering.data.ts` / `product.data.ts` — experience, projects, skills
- `case-studies.data.ts` — product case studies. To publish one, fill in its `sections`, set `status: 'published'`,
  and add a new case study's URL to `prerender-routes.txt` and `src/sitemap.xml`.
