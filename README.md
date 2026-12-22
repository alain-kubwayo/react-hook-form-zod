# React Hook Form Demo (with Zod + Zustand)

A small React + TypeScript project that shows how to build a **type-safe, validated registration form** with [React Hook Form](https://react-hook-form.com/) and [Zod](https://zod.dev/), and how to **share the validated data across components** with a [Zustand](https://zustand.docs.pmnd.rs/) store.

Built as a training project by **HC Solutions**.

---

## What you will learn

- Defining validation rules with a Zod schema
- Keeping the schema and the TypeScript types in sync
- Connecting Zod to React Hook Form with `zodResolver`
- Registering inputs, including number fields (`valueAsNumber`)
- Displaying validation error messages from `formState.errors`
- Cross-field validation (password must match confirm password) with `.refine()`
- Sharing form data with any component using a Zustand store, without prop drilling

## Tech stack

| Tool | Purpose |
| --- | --- |
| [React](https://react.dev/) + TypeScript | UI and type safety |
| [Vite](https://vite.dev/) | Dev server and build tool |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [React Hook Form](https://react-hook-form.com/) | Form state and submission |
| [Zod](https://zod.dev/) | Schema validation and type inference |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | Bridge between React Hook Form and Zod |
| [Zustand](https://zustand.docs.pmnd.rs/) | Lightweight global store |

### Why Zod?

- Quite popular, with a lot of features
- Simple: concise syntax for validation rules compared to something like Yup
- Lightweight
- Built with TypeScript in mind, with excellent type checking and type inference

## Prerequisites

- [Node.js](https://nodejs.org/en)
- npm (comes with Node.js)

## Getting started

### Run an existing copy

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (Vite defaults to `http://localhost:5173/`).

### Build it from scratch

1. Create the project:

   ```bash
   npm create vite@latest react-hook-form-demo -- --template react-ts
   ```

2. Add Tailwind CSS:

   ```bash
   npm install tailwindcss @tailwindcss/vite
   ```

   In `vite.config.ts`, import the plugin and add `tailwindcss()` to the `plugins` array:

   ```ts
   import tailwindcss from '@tailwindcss/vite'
   ```

   In `src/index.css`, remove everything and add:

   ```css
   @import "tailwindcss";
   ```

3. Clean up the starter code: delete `App.css` and reduce `App.tsx` to a blank component.

4. Install the form, validation and store libraries:

   ```bash
   npm i zod react-hook-form @hookform/resolvers
   npm i zustand
   ```

## Project structure

```
src/
├── App.tsx                 # Registration form (schema, validation, submit)
├── Profile.tsx             # Reads the saved profile from the store
├── store/
│   └── profileStore.ts     # Zustand store holding the profile
└── index.css               # Tailwind import
```

## How it works

### 1. The schema (Zod)

The schema describes the shape and rules of the form:

```ts
const schema: ZodType<FormData, FormData> = z.object({
  firstName: z.string().min(2).max(30),
  lastName: z.string().min(2).max(30),
  email: z.string().email(),
  age: z.number().min(18).max(70),
  password: z.string().min(5).max(20),
  confirmPassword: z.string().min(5).max(20),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"]
});
```

### Validation rules

| Field | Rule |
| --- | --- |
| First name | String, 2 to 30 characters |
| Last name | String, 2 to 30 characters |
| Email | Must be a valid email format |
| Age | Number, between 18 and 70 |
| Password | String, 5 to 20 characters |
| Confirm password | String, 5 to 20 characters, must match password |

### 2. The TypeScript type

A `FormData` type mirrors the schema, and the schema is annotated with `ZodType<FormData, FormData>` so TypeScript checks that the two stay identical.

### 3. React Hook Form + resolver

`zodResolver(schema)` connects Zod to React Hook Form, so every submit is checked against the schema:

```ts
const { register, handleSubmit, formState: { errors } } =
  useForm<FormData>({ resolver: zodResolver(schema) });
```

- `register("field")` links an input to a field in the schema.
- Number inputs use `register("age", { valueAsNumber: true })` so the value is a number, not a string.
- `handleSubmit(submitData)` runs `submitData` only after the form is submitted **and** passes validation.

### 4. Error messages

`errors` contains an entry for every field that failed. Show the message below the input:

```tsx
{ errors.firstName && <p className="text-red-700">{errors.firstName.message}</p>}
```

### 5. Sharing data with Zustand

Components like a navbar or a profile page are not parents or children of the form, so passing props down is not an option. Instead, the form saves the validated data into a store:

```ts
// src/store/profileStore.ts
export const useProfileStore = create<ProfileState>((set) => ({
  profile: null,
  setProfile: (profile) => set({ profile })
}));
```

```ts
// src/App.tsx
const setProfile = useProfileStore((state) => state.setProfile);

const submitData = (data: FormData) => {
  setProfile({
    firstName: data.firstName,
    lastName: data.lastName,
    email: data.email,
    age: data.age
  });
}
```

Any component can then read the data, for example `Profile.tsx`:

```ts
const profile = useProfileStore((state) => state.profile);
```

> Note: the password fields are intentionally **not** stored. Only the profile fields are saved.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build locally |

## Try it out

1. Submit the empty form and watch the error messages appear.
2. Enter an age below 18 or an invalid email.
3. Use two different passwords and check the "Passwords do not match" message.
4. Fill in valid data, submit, and check the browser console, then render `<Profile />` to see the data read from the store.
