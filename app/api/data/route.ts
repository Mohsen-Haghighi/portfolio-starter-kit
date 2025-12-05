import { services } from "@/data/services";

export function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const message = process.env.MY_SECRET_MESSAGE;
  try {
    if (!type) {
      return Response.json(
        { success: false, error: "Missing 'type' query parameter." },
        { status: 400 }
      );
    }

    if (type === "services") {
      return Response.json(
        {
          success: true,
          count: services.length,
          data: services,
          envMessage: message,
        },
        { status: 200 }
      );
    }

    return Response.json(
      { success: false, error: `Unknown type: ${type}` },
      { status: 400 }
    );
  } catch (error) {
    return Response.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
