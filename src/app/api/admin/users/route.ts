import { createPasswordReset, createUser, currentUser, deleteUser, readUsers, resetLink, updateUser, type Role } from "@/lib/cms/auth";
import { mailConfigured, sendMail } from "@/lib/cms/mail";
import { fail, guard, isResponse, ok, readJson } from "@/lib/cms/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return fail("Please sign in again.", 401);
  if (user.role !== "admin") return fail("Administrators only.", 403);
  const users = (await readUsers()).map(({ id, username, name, email, role, createdAt, lastLogin }) => ({
    id,
    username,
    name,
    email,
    role,
    createdAt,
    lastLogin,
  }));
  return ok({ users });
}

export async function POST(request: Request) {
  const actor = await guard(request, "admin");
  if (isResponse(actor)) return actor;

  const body = await readJson(request);
  const role: Role = body?.role === "admin" ? "admin" : "staff";
  try {
    const user = await createUser({
      username: String(body?.username ?? ""),
      name: String(body?.name ?? ""),
      password: String(body?.password ?? ""),
      role,
      email: String(body?.email ?? ""),
    });
    return ok({ user: { id: user.id, username: user.username, name: user.name, email: user.email, role: user.role } }, { status: 201 });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The account could not be created.", 422);
  }
}

export async function PATCH(request: Request) {
  const actor = await guard(request, "admin");
  if (isResponse(actor)) return actor;

  const body = await readJson(request);
  const id = String(body?.id ?? "");
  if (!id) return fail("Which account?", 422);

  try {
    if (body?.role === "staff") {
      const admins = (await readUsers()).filter((entry) => entry.role === "admin");
      const target = admins.find((entry) => entry.id === id);
      if (target && admins.length === 1) return fail("At least one administrator must remain.", 422);
    }
    const user = await updateUser(id, {
      name: body?.name === undefined ? undefined : String(body.name),
      role: body?.role === "admin" || body?.role === "staff" ? body.role : undefined,
      password: body?.password ? String(body.password) : undefined,
      email: body?.email === undefined ? undefined : String(body.email),
    });
    return ok({ user: { id: user.id, username: user.username, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The account could not be updated.", 422);
  }
}

export async function DELETE(request: Request) {
  const actor = await guard(request, "admin");
  if (isResponse(actor)) return actor;

  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!id) return fail("Which account?", 422);
  if (id === actor.id) return fail("You cannot remove your own account.", 422);

  try {
    await deleteUser(id);
    return ok({ deleted: true });
  } catch (error) {
    return fail(error instanceof Error ? error.message : "The account could not be removed.", 422);
  }
}
