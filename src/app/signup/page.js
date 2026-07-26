"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  GraduationCap,
  Bus,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();

  const [role, setRole] = useState("student");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [message, setMessage] = useState("");

  const generateParentPassword = () => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let pass = "";

    for (let i = 0; i < 8; i++) {
      pass += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    return pass;
  };

  const handleSignup = () => {
    setMessage("");

    if (
      !name ||
      !email ||
      !phone ||
      !department ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    const users =
      JSON.parse(
        localStorage.getItem("transitUsers")
      ) || [];

    // Generate IDs

    const studentCount =
      users.filter(
        (u) => u.role === "student"
      ).length + 1;

    const driverCount =
      users.filter(
        (u) => u.role === "driver"
      ).length + 1;

    let userId = "";

    let parentId = "";

    let parentPassword = "";

    if (role === "student") {

      userId =
        "STU" +
        String(studentCount).padStart(3, "0");

      parentId =
        "PAR" +
        String(studentCount).padStart(3, "0");

      parentPassword =
        generateParentPassword();

    } else {

      userId =
        "DRV" +
        String(driverCount).padStart(3, "0");

    }

    const exists = users.find(
      (u) => u.userId === userId
    );

    if (exists) {
      setMessage("User already exists.");
      return;
    }

    users.push({

      role,

      name,

      email,

      phone,

      department,

      userId,

      password,

      parentId,

      parentPassword,

      parentPasswordChanged: false,

    });

    localStorage.setItem(
      "transitUsers",
      JSON.stringify(users)
    );    if (role === "student") {

      alert(

`🎉 Account Created Successfully!

━━━━━━━━━━━━━━━━━━━━━━

STUDENT LOGIN

Student ID : ${userId}

Password : ${password}

━━━━━━━━━━━━━━━━━━━━━━

PARENT LOGIN

Parent ID : ${parentId}

Temporary Password : ${parentPassword}

━━━━━━━━━━━━━━━━━━━━━━

⚠ Please share the Parent ID and Temporary Password with your parent.

The parent will be asked to change the password during their first login.`

      );

    } else {

      alert(

`🎉 Driver Account Created!

Driver ID : ${userId}

Password : ${password}`

      );

    }

    router.push("/login");

  };

  return (

    <main className="min-h-screen bg-[#030712] flex items-center justify-center px-6 text-white">

      <Link
        href="/login"
        className="absolute top-8 left-8 flex items-center gap-2 text-gray-400 hover:text-white"
      >
        <ArrowLeft size={20} />
        Back
      </Link>

      <div className="w-full max-w-xl rounded-3xl bg-[#111827] border border-white/10 p-10">

        <h1 className="text-5xl font-bold text-center">

          Create

          <span className="text-blue-500">
            {" "}
            Account
          </span>

        </h1>

        <p className="text-center text-gray-400 mt-3">

          Register to TransitIQ

        </p>

        {/* Role */}

        <div className="flex mt-8 rounded-2xl overflow-hidden bg-[#1F2937]">

          <button
            onClick={() => setRole("student")}
            className={`flex-1 py-4 transition ${
              role === "student"
                ? "bg-blue-600"
                : "hover:bg-white/10"
            }`}
          >

            <GraduationCap
              className="mx-auto mb-2"
            />

            Student

          </button>

          <button
            onClick={() => setRole("driver")}
            className={`flex-1 py-4 transition ${
              role === "driver"
                ? "bg-orange-600"
                : "hover:bg-white/10"
            }`}
          >

            <Bus
              className="mx-auto mb-2"
            />

            Driver

          </button>

        </div>

        <input
          className="w-full mt-6 bg-[#1F2937] rounded-xl p-4 outline-none"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full mt-4 bg-[#1F2937] rounded-xl p-4 outline-none"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full mt-4 bg-[#1F2937] rounded-xl p-4 outline-none"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <input
          className="w-full mt-4 bg-[#1F2937] rounded-xl p-4 outline-none"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <div className="relative">

          <input
            type={showPassword ? "text" : "password"}
            className="w-full mt-4 bg-[#1F2937] rounded-xl p-4 outline-none"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className="absolute right-5 top-8"
          >
            {showPassword ? (
              <EyeOff />
            ) : (
              <Eye />
            )}
          </button>

        </div>        <input
          type={showPassword ? "text" : "password"}
          className="w-full mt-4 bg-[#1F2937] rounded-xl p-4 outline-none"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(e.target.value)
          }
        />

        {message && (
          <p className="text-red-500 mt-4 text-center">
            {message}
          </p>
        )}

        <button
          onClick={handleSignup}
          className={`w-full mt-8 rounded-xl py-4 text-lg font-semibold transition ${
            role === "student"
              ? "bg-blue-600 hover:bg-blue-700"
              : "bg-orange-600 hover:bg-orange-700"
          }`}
        >
          Create Account
        </button>

        <div className="text-center mt-6">

          <p className="text-gray-400">
            Already have an account?
          </p>

          <Link
            href="/login"
            className="text-blue-500 font-semibold hover:text-blue-400"
          >
            Login
          </Link>

        </div>

        <div className="mt-8 rounded-2xl bg-[#1F2937] border border-white/10 p-5">

          <h3 className="font-semibold mb-3">
            Account Information
          </h3>

          {role === "student" ? (

            <ul className="text-sm text-gray-400 space-y-2">

              <li>
                • A Student ID will be generated automatically.
              </li>

              <li>
                • A linked Parent ID will also be generated.
              </li>

              <li>
                • A temporary Parent Password will be created automatically.
              </li>

              <li>
                • The parent must change the password after the first login.
              </li>

            </ul>

          ) : (

            <ul className="text-sm text-gray-400 space-y-2">

              <li>
                • Driver accounts are normally created by the administrator.
              </li>

              <li>
                • This signup is for demonstration purposes.
              </li>

            </ul>

          )}

        </div>

      </div>

    </main>

  );
}