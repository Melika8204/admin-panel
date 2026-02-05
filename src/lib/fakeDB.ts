export interface User {
  name?: string;
  emailOrPhone: string;
  password: string;
  role: "admin" | "user";
}

export const fakeUsers: User[] = [
  {
    name: "سهراب سپهری",
    emailOrPhone: "s.sepehri@example.com",
    password: "123456",
    role: "admin",
  },
  {
    name: "علی رضایی",
    emailOrPhone: "ali.r@example.com",
    password: "123456",
    role: "user",
  },
];
