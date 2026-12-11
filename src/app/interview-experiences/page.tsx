import type { Metadata } from 'next'
import BlogsListClient from '@/components/BlogsListClient'
import { interviewExperiences } from '@/data/blogs'

export const metadata: Metadata = {
  title: 'Interview Experiences | Tushar Bhardwaj',
  description: 'Firsthand accounts of software engineering interview rounds and hiring processes.',
  alternates: { canonical: '/interview-experiences' },
}

export default function InterviewExperiencesPage() {
  return <BlogsListClient blogs={interviewExperiences} section="interviews" />
}
