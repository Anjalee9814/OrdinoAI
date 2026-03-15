const { test, expect } = require('@playwright/test');


// Test 1 - Check all login page elements are visible
test('Login page elements should be visible', async ({ page }) => {

  // Load the Signin page
  await page.goto('https://portal.staging.ordino.ai/login');
  await page.waitForLoadState('networkidle');

  // Logo
  const logo = page.locator('img.img-fluid.login__logo--desktop:visible');
  await expect(logo).toBeVisible();

  // Signin title
  const signinTitle = page.locator('h2.login__title--desktop');
  await expect(signinTitle).toBeVisible();


  // Email input field
  const usernameInput = page.getByPlaceholder('markrossi@company.com')
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toHaveAttribute('placeholder', 'markrossi@company.com');

  // Password input field
  const passwordInput = page.getByPlaceholder('••••••••');
  await expect(passwordInput).toBeVisible();
  await expect(passwordInput).toHaveAttribute('placeholder', '••••••••');


  // Forgot password link
  const forgotPasswordLink = page.locator('a.login__forgot-link')
  await expect(forgotPasswordLink).toBeVisible();
  await expect(forgotPasswordLink).toHaveText('Forgot Password?');

  // Signin button
  const loginButton = page.locator('button.login__submit-button.btn.btn-secondary');
  await expect(loginButton).toBeVisible();
  await expect(loginButton).toHaveText('Sign In');

//Google signin button
  const googleSigninButton = page.locator('button:has-text("Google")');
  await expect(googleSigninButton).toBeVisible();


  // Microsoft signin button
  const microsoftSigninButton = page.locator('button:has-text("Microsoft")');
  await expect(microsoftSigninButton).toBeVisible();

  //Dont have an account link
  const dontHaveAccountLink = page.locator('a:has-text("Create account")')
  await expect(dontHaveAccountLink).toBeVisible();
  await expect(dontHaveAccountLink).toHaveText("Create account");

//Welcome to Ordino AI
  const welcomeToOrdinoAI = page.locator('h2:has-text("Welcome to Ordino AI")');
  await expect(welcomeToOrdinoAI).toBeVisible();
  await expect(welcomeToOrdinoAI).toHaveText("Welcome to Ordino AI");


 const redefiningTheNext = page.locator('p:has-text("Redefining the next generation of intelligent Quality ERP through seamless orchestration.")');
  await expect(redefiningTheNext).toBeVisible();
  await expect(redefiningTheNext).toHaveText("Redefining the next generation of intelligent Quality ERP through seamless orchestration.");


  const transformFragmented= page.locator('.screen-spliter__quote-text');
  await expect(transformFragmented).toBeVisible();
  await expect(transformFragmented).toHaveText("Transforms fragmented, human-centric QA into an intelligent, autonomous quality orchestrator that blends human judgement with AI");

  const paradigmShift = page.locator('p:has-text("— A paradigm-shift, a category of its own")');
  await expect(paradigmShift).toBeVisible();
  await expect(paradigmShift).toHaveText("— A paradigm-shift, a category of its own");

});


// Test 2 - Check all registration page elements are visible
test('Registration  page elements should be visible', async ({ page }) => {

  // Load the registration page
  await page.goto('https://portal.staging.ordino.ai/register');
  await page.waitForLoadState('networkidle');

  // Logo
  const logo = page.locator('img.img-fluid.login__logo--desktop:visible');
  await expect(logo).toBeVisible();

  // Create  account title
  const createAccountTitle = page.locator('h2.login__title--desktop');
  await expect(createAccountTitle).toBeVisible();


  //First name input field
  const firstNameInput = page.getByRole('textbox', { name: 'First Name' });
  await expect(firstNameInput).toBeVisible();

  //Last name input field
  const lastNameInput = page.getByRole('textbox', { name: 'Last Name' });
  await expect(lastNameInput).toBeVisible();


  // Email input field
  const usernameInput = page.getByRole('textbox', { name: 'Email Address' });
  await expect(usernameInput).toBeVisible();
  await expect(usernameInput).toHaveAttribute('placeholder', 'markrossi@company.com');

  // Password input field
  const passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
  await expect(passwordInput).toBeVisible();


  //Confirm password input field
  const confirmPasswordInput = page.getByRole('textbox', { name: 'Confirm Password', exact: true });
  await expect(confirmPasswordInput).toBeVisible();


  //I confirm that I accept the Terms and Service
  const termsAndServiceCheckbox = page.locator('label:has-text("I confirm that I accept the Terms and Service")');
  await expect(termsAndServiceCheckbox).toBeVisible();


  // Create account button
  const createAccountButton = page.locator('button:has-text("Create Account")');
  await expect(createAccountButton).toBeVisible();
  await expect(createAccountButton).toContainText('Create Account');

  //I don't have an account link
  const alreadyHaveAccountLink = page.getByRole('link', { name: 'Sign In', exact: true });
  await expect(alreadyHaveAccountLink).toBeVisible();

//Google signin button
  const googleSigninButton = page.locator('button:has-text("Google")');
  await expect(googleSigninButton).toBeVisible();


// Microsoft signin button
  const microsoftSigninButton = page.locator('button:has-text("Microsoft")');
  await expect(microsoftSigninButton).toBeVisible();


//Welcome to Ordino AI
  const welcomeToOrdinoAI = page.locator('h2:has-text("Welcome to Ordino AI")');
  await expect(welcomeToOrdinoAI).toBeVisible();
  await expect(welcomeToOrdinoAI).toHaveText("Welcome to Ordino AI");


 const redefiningTheNext = page.locator('p:has-text("Redefining the next generation of intelligent Quality ERP through seamless orchestration.")');
 await expect(redefiningTheNext).toBeVisible();
  await expect(redefiningTheNext).toHaveText("Redefining the next generation of intelligent Quality ERP through seamless orchestration.");


  const transformFragmented= page.locator('.screen-spliter__quote-text');
  await expect(transformFragmented).toBeVisible();
  await expect(transformFragmented).toHaveText("Transforms fragmented, human-centric QA into an intelligent, autonomous quality orchestrator that blends human judgement with AI");

  const paradigmShift = page.locator('p:has-text("— A paradigm-shift, a category of its own")');
  await expect(paradigmShift).toBeVisible();
  await expect(paradigmShift).toHaveText("— A paradigm-shift, a category of its own");

});