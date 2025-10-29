import { NextRequest, NextResponse } from "next/server";
import { getAllCases, createCase, updateCase, deleteCase } from "@/controllers/disciplinaryController";
import { connectDB } from "@/lib/mongodb";


export const PUT = async (
  req: NextRequest,
  context: { params: Promise<{ id: string }> } // 👈 params is now a Promise
) => {
  try {
    const { id } = await context.params; // 👈 must await the Promise
    console.log("📝 Updating Case ID:", id);

    await connectDB();
    const data = await req.json();
    console.log("🧩 Data:", data);

    const updated = await updateCase(req, id, data);
    return NextResponse.json(updated, { status: 200 });
  } catch (error: any) {
    console.error("❌ Update Error:", error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
};

export const DELETE = async (req, { params }) => {
  try {
    const deleted = await deleteCase(req, params.id);
    if (!deleted) return NextResponse.json({ message: "Case not found" }, { status: 404 });
    return NextResponse.json({ message: "Deleted successfully", deleted });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
};