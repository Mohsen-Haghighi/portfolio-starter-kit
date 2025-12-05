import { services } from "@/data/services";

export function GET() {
  return Response.json({
    success: true,
    count: services.length,
    data: services,
  });
}
