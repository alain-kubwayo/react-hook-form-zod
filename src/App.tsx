import { z, ZodType } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Profile from "./Profile";
import { useProfileStore } from "./store/profileStore";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  password: string;
  confirmPassword: string;
}

function App() {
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

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) });

  const setProfile = useProfileStore((state) => state.setProfile);

  const submitData = (data: FormData) => {
    console.log("It worked: ", data);
    setProfile({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      age: data.age
    });
  }

  return (
    <>
      <form onSubmit={handleSubmit(submitData)} className="max-w-sm mx-auto mt-10 p-6 rounded-xl shadow-lg bg-gray-200">
        <h1 className="text-2xl font-bold mb-4">Register</h1>
        <label className="flex flex-col">
          <span>First Name: </span>
          <input type="text" className="border py-1 px-2" {...register("firstName")} />
        </label>
        {errors.firstName && <p className="text-red-700">{errors.firstName.message}</p>}
        <label className="flex flex-col">
          <span>Last Name: </span>
          <input type="text" className="border py-1 px-2" {...register("lastName")} />
        </label>
        {errors.lastName && <p className="text-red-700">{errors.lastName.message}</p>}
        <label className="flex flex-col">
          <span>Email: </span>
          <input type="email" className="border py-1 px-2" {...register("email")} />
        </label>
        {errors.email && <p className="text-red-700">{errors.email.message}</p>}
        <label className="flex flex-col">
          <span>Age: </span>
          <input type="number" className="border py-1 px-2" {...register("age", { valueAsNumber: true })} />
        </label>
        {errors.age && <p className="text-red-700">{errors.age.message}</p>}
        <label className="flex flex-col">
          <span>Password: </span>
          <input type="password" className="border py-1 px-2" {...register("password")} />
        </label>
        {errors.password && <p className="text-red-700">{errors.password.message}</p>}
        <label className="flex flex-col">
          <span>Confirm Password: </span>
          <input type="password" className="border py-1 px-2" {...register("confirmPassword")} />
        </label>
        {errors.confirmPassword && <p className="text-red-700">{errors.confirmPassword.message}</p>}
        <input type="submit"  className="border py-1 px-2 mt-3 w-full" />
      </form>

      <Profile />
    </>
  )
}

export default App;
