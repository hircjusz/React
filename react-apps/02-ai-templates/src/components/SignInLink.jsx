import { User } from 'lucide-react'

export default function SignInLink() {
  return (
    <a
      href="#signin"
      className="flex h-16 shrink-0 items-center gap-3 border-t border-line px-6 text-soft hover:text-ink"
    >
      <User className="size-5" />
      Sign In
    </a>
  )
}
