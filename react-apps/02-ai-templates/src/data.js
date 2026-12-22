import {
  Bot,
  CloudDownload,
  Layers,
  Link2,
  Settings,
  Terminal,
} from 'lucide-react'

export const navItems = [
  { id: 'skills', label: 'Skills', icon: Layers, count: 1036 },
  { id: 'agents', label: 'Agents', icon: Bot, count: 424 },
  { id: 'commands', label: 'Commands', icon: Terminal, count: 288 },
  { id: 'settings', label: 'Settings', icon: Settings, count: 90 },
  { id: 'hooks', label: 'Hooks', icon: Link2, count: 66 },
  { id: 'mcps', label: 'MCPs', icon: CloudDownload, count: 200 },
]

export const categories = ['all', 'development', 'design', 'testing']

export const sortOptions = ['Most Popular', 'Name']

// Sample data. A real app would load this from an API.
export const components = [
  { id: 1, type: 'skills', name: 'Nodejs Backend Patterns', category: 'development', downloads: 144, scanned: true, description: 'Comprehensive guidance for building scalable, maintainable, and production-ready Node.js backend applications with Express and Fastify.' },
  { id: 2, type: 'skills', name: 'E2e Testing Patterns', category: 'development', downloads: 142, scanned: true, description: 'Build reliable, fast, and maintainable end-to-end test suites that provide confidence to ship code quickly and catch regressions early.' },
  { id: 3, type: 'skills', name: 'Cloud Devops', category: 'development', downloads: 136, scanned: true, description: 'Cloud infrastructure and DevOps workflow covering AWS, Azure, GCP, Kubernetes, Terraform, CI/CD, monitoring, and incident response.' },
  { id: 4, type: 'skills', name: 'Graphql', category: 'development', downloads: 136, scanned: true, description: 'GraphQL gives clients exactly the data they need - no more, no less. One endpoint, typed schema, and introspection built in.' },
  { id: 5, type: 'skills', name: 'React Performance', category: 'development', downloads: 128, scanned: false, description: 'Find slow renders, split large bundles, and keep long lists smooth with practical patterns for modern React applications.' },
  { id: 6, type: 'skills', name: 'Color Systems', category: 'design', downloads: 97, scanned: true, description: 'Create an accessible palette with semantic names, light and dark themes, and contrast that works for every reader.' },
  { id: 7, type: 'skills', name: 'Unit Test Writer', category: 'testing', downloads: 88, scanned: false, description: 'Write small, focused tests that describe behaviour, fail for one reason, and stay useful after the code is refactored.' },
  { id: 8, type: 'skills', name: 'Postgres Queries', category: 'development', downloads: 81, scanned: true, description: 'Read query plans, choose the right index, and rewrite slow statements without changing the result they return.' },
  { id: 9, type: 'agents', name: 'Code Reviewer', category: 'development', downloads: 210, scanned: true, description: 'Reads a change the way a careful teammate would and points out bugs, unclear names, and missing tests.' },
  { id: 10, type: 'agents', name: 'Layout Helper', category: 'design', downloads: 74, scanned: false, description: 'Turns a rough screenshot into a list of boxes, spacing values, and components that you can build one by one.' },
  { id: 11, type: 'commands', name: 'Generate Tests', category: 'testing', downloads: 119, scanned: true, description: 'Creates a first set of tests for the current file, then lists the cases that still need a human decision.' },
]
