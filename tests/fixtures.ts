import { test as base, expect } from '@playwright/test';
import { Pages } from '../pages/pages';

type Fixtures = {
  pages: ReturnType<typeof Pages>;
  searchProduct: (productName: string) => Promise<void>;
};

export const test = base.extend<Fixtures>({
  pages: async ({ page }, use) => {
    await use(Pages(page));
  },
  searchProduct: async ({ pages }, use) => {
    await use((productName) =>
      pages.searchPage.searchForProductWithEnter(productName),
    );
  },
});

export { expect };
