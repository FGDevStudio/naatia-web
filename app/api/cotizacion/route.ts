import {NextResponse} from "next/server";
// Until a verified privacy notice and delivery provider are configured, do not accept lead data.
export async function POST(){return NextResponse.json({message:"Cotiza directamente desde los canales de contacto de Naatia."},{status:503});}
export async function GET(){return NextResponse.json({message:"Método no permitido"},{status:405});}
