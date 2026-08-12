import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      name,
      email,
      password,
      dateOfBirth,
      accountRole,
    } = body;

    // Validate required fields
    if (
      !name ||
      !email ||
      !password ||
      !dateOfBirth ||
      !accountRole
    ) {
      return NextResponse.json(
        {
          error:
            "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // Normalize email
    const normalizedEmail = String(email)
      .trim()
      .toLowerCase();

    // Validate email
    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
      return NextResponse.json(
        {
          error:
            "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Validate password
    if (String(password).length < 8) {
      return NextResponse.json(
        {
          error:
            "Password must contain at least 8 characters.",
        },
        { status: 400 }
      );
    }

    // Validate account role
    const validRoles = [
      "SUGAR_DADDY",
      "SUGAR_MOMMY",
      "SUGAR_BABY",
      "OPEN_TO_MATCH",
    ];

    if (!validRoles.includes(accountRole)) {
      return NextResponse.json(
        {
          error:
            "Please select a valid account type.",
        },
        { status: 400 }
      );
    }

    // Validate date
    const birthDate = new Date(dateOfBirth);

    if (Number.isNaN(birthDate.getTime())) {
      return NextResponse.json(
        {
          error:
            "Please provide a valid date of birth.",
        },
        { status: 400 }
      );
    }

    // Calculate age
    const today = new Date();

    let age =
      today.getFullYear() -
      birthDate.getFullYear();

    const monthDifference =
      today.getMonth() -
      birthDate.getMonth();

    if (
      monthDifference < 0 ||
      (monthDifference === 0 &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    // Adults only
    if (age < 18) {
      return NextResponse.json(
        {
          error:
            "You must be at least 18 years old to join SugarSphere.",
        },
        { status: 400 }
      );
    }

    // Check existing user
    const existingUser =
      await prisma.user.findUnique({
        where: {
          email: normalizedEmail,
        },
      });

    if (existingUser) {
      return NextResponse.json(
        {
          error:
            "An account with this email already exists.",
        },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash =
      await bcrypt.hash(
        String(password),
        12
      );

    // Create user
    const user = await prisma.user.create({
      data: {
        name: String(name).trim(),
        email: normalizedEmail,
        passwordHash,
        dateOfBirth: birthDate,
        accountRole,
        status: "ACTIVE",
        profileComplete: false,
      },

      select: {
        id: true,
        name: true,
        email: true,
        accountRole: true,
        status: true,
        profileComplete: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Your SugarSphere account has been created.",
        user,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error(
      "Registration error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Something went wrong while creating your account.",
      },
      { status: 500 }
    );
  }
}