function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export function getValidCredentials() {
  return {
    userName: requiredEnvironmentVariable('TEST_USER_EMAIL'),
    password: requiredEnvironmentVariable('TEST_USER_PASSWORD'),
  };
}
