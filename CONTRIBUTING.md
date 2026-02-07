# Contributing to AlgoMarket

Thank you for your interest in contributing to AlgoMarket! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Git
- Basic knowledge of TypeScript, React, and Next.js

### Setup
1. Fork the repository
2. Clone your fork locally
3. Follow the setup instructions in the main README

## 📋 Development Guidelines

### Code Style
- Use TypeScript for all new code
- Follow ESLint configuration
- Use meaningful variable and function names
- Add comments for complex logic
- Keep components small and focused

### Commit Messages
Use conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Examples:
- `feat(ai): add sentiment analysis algorithm matcher`
- `fix(ui): resolve mobile responsive issues`
- `docs(api): update algorithm endpoint documentation`

### Branch Naming
- `feature/description` for new features
- `fix/description` for bug fixes
- `docs/description` for documentation
- `refactor/description` for refactoring

## 🏗️ Project Structure

### Adding New Features
1. Create API endpoints in `src/app/api/`
2. Add UI components in `src/components/`
3. Create pages in `src/app/`
4. Update types as needed
5. Add tests if applicable

### Database Changes
1. Modify `prisma/schema.prisma`
2. Run `bun run db:push`
3. Update seed data if needed
4. Update API types

### UI Components
- Use shadcn/ui components when possible
- Follow existing design patterns
- Ensure mobile responsiveness
- Add proper accessibility attributes

## 🧪 Testing

### Running Tests
```bash
bun run test        # Run all tests
bun run test:watch  # Run tests in watch mode
bun run test:cover  # Run tests with coverage
```

### Writing Tests
- Test components with React Testing Library
- Test API endpoints with appropriate tools
- Test database operations
- Add integration tests for complex features

## 📝 Documentation

### API Documentation
- Update API docs in README.md
- Add request/response examples
- Document error responses
- Include authentication requirements

### Component Documentation
- Add JSDoc comments for complex functions
- Document prop types
- Include usage examples
- Update README for new features

## 🤝 Pull Request Process

### Before Submitting
1. Ensure your code follows style guidelines
2. Add tests for new functionality
3. Update documentation
4. Test your changes thoroughly
5. Ensure all tests pass

### PR Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Added tests for new functionality
- [ ] All tests pass
- [ ] Manual testing completed

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No breaking changes (or documented)
```

## 🐛 Bug Reports

### Reporting Bugs
1. Use the issue template
2. Provide clear reproduction steps
3. Include environment details
4. Add screenshots if applicable
5. Include error messages/logs

### Bug Fix Process
1. Reproduce the issue
2. Identify root cause
3. Write failing test
4. Implement fix
5. Ensure test passes
6. Update documentation if needed

## 💡 Feature Requests

### Proposing Features
1. Check existing issues first
2. Use the feature request template
3. Describe the problem clearly
4. Suggest potential solutions
5. Consider implementation complexity

### Feature Implementation
1. Design the solution
2. Create implementation plan
3. Break into small tasks
4. Implement incrementally
5. Get feedback early

## 🎯 Development Priorities

### High Priority
- Bug fixes
- Security improvements
- Performance optimizations
- Core functionality

### Medium Priority
- New features
- UI/UX improvements
- Documentation
- Test coverage

### Low Priority
- Nice-to-have features
- Code refactoring
- Tooling improvements

## 📞 Getting Help

### Communication Channels
- GitHub Issues: Bug reports and feature requests
- GitHub Discussions: General questions and ideas
- Code Reviews: Feedback on implementations

### Resources
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com/)

## 🏆 Recognition

### Contributors
All contributors are recognized in:
- README.md contributors section
- Release notes
- Annual contributor highlights

### Types of Contributions
- Code contributions
- Documentation improvements
- Bug reports and triage
- Community support
- Design contributions

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AlgoMarket! 🚀