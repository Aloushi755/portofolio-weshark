import { NextResponse } from 'next/server'
import { getProjects } from '@/app/lib/sanity/queries'

export async function GET() {
  const projects = await getProjects()
  return NextResponse.json(projects)
}
