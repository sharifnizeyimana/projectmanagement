# Contributing to Project Command Center

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## 🌟 How to Contribute

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the behavior
- **Expected behavior** vs actual behavior
- **Screenshots** if applicable
- **Environment details** (OS, Node version, browser)
- **Additional context** that might be helpful

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description** of the feature
- **Use case** - why would this be useful?
- **Possible implementation** if you have ideas
- **Alternative solutions** you've considered

### Pull Requests

1. **Fork the repository** and create your branch from `main`

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write clean, readable code
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation as needed

3. **Test your changes**

   ```bash
   npm test
   npm run lint
   npm run format:check
   ```

4. **Commit your changes**
   - Use clear, descriptive commit messages
   - Follow conventional commits format (optional but appreciated):
     - `feat:` for new features
     - `fix:` for bug fixes
     - `docs:` for documentation
     - `style:` for formatting changes
     - `refactor:` for code refactoring
     - `test:` for adding tests
     - `chore:` for maintenance tasks

5. **Push to your fork** and submit a pull request

   ```bash
   git push origin feature/your-feature-name
   ```

6. **Fill out the PR template** with details about your changes

## 🎯 Code Style

### TypeScript

- Use TypeScript for all new code
- Define proper types, avoid `any`
- Use interfaces for object shapes
- Export types when they're reusable

### React

- Use functional components with hooks
- Keep components focused and small
- Use descriptive prop names
- Add JSDoc comments for complex components

### Formatting

- Code is automatically formatted with Prettier on commit
- 2 spaces for indentation
- Single quotes for strings
- Trailing commas where valid

### Best Practices

- Write self-documenting code
- Add comments for complex logic
- Keep functions small and focused
- Use meaningful variable names
- Avoid premature optimization

## 🧪 Testing

- Write tests for new features
- Update tests when modifying existing features
- Ensure all tests pass before submitting PR
- Aim for good test coverage

```bash
# Run tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run with coverage
npm test -- --coverage
```

## 📁 Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page-level components
├── lib/            # Utilities and business logic
│   ├── api.ts      # API layer
│   ├── auth.tsx    # Authentication
│   ├── types.ts    # TypeScript types
│   └── ...
└── tests/          # Test files
```

### Adding Components

1. Create component file in `src/components/`
2. Export from `src/components/index.ts`
3. Add TypeScript types for props
4. Include ARIA labels for accessibility
5. Write tests if applicable

### Adding API Endpoints

1. Add function to `src/lib/api.ts`
2. Support both JSON Server and Supabase backends
3. Add proper error handling
4. Update TypeScript types if needed

## 🚦 Development Workflow

1. **Setup development environment**

   ```bash
   npm install
   npm run dev:full
   ```

2. **Make changes** to code

3. **Test locally**
   - Manual testing in browser
   - Run automated tests
   - Check for console errors

4. **Run quality checks**

   ```bash
   npm run lint
   npm run format
   npm test
   ```

5. **Commit and push**
   - Husky will run pre-commit hooks automatically
   - Fix any issues before committing

6. **Create pull request**

## 📋 PR Checklist

Before submitting a pull request, ensure:

- [ ] Code follows the project's style guidelines
- [ ] Tests pass locally (`npm test`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code is formatted (`npm run format`)
- [ ] Documentation updated if needed
- [ ] Commit messages are clear
- [ ] PR description explains the changes
- [ ] No breaking changes (or clearly documented)

## 🐛 Debugging Tips

### Common Issues

**Port conflicts:**

```bash
# Change Vite port
npm run dev -- --port 3000

# Change API port
npm run dev:api -- --port 3002
```

**Stale cache:**

```bash
# Clear Vite cache
rm -rf node_modules/.vite

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

**TypeScript errors:**

```bash
# Check types
npx tsc --noEmit
```

## 💬 Communication

- Use GitHub Issues for bug reports and feature requests
- Be respectful and constructive
- Provide context and examples
- Be patient - maintainers are volunteers

## 📜 Code of Conduct

### Our Pledge

We are committed to providing a welcoming and inspiring community for all. Please be respectful and professional in all interactions.

### Our Standards

**Positive behavior includes:**

- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards others

**Unacceptable behavior includes:**

- Harassment of any kind
- Trolling, insulting, or derogatory comments
- Public or private harassment
- Publishing others' private information
- Other conduct considered inappropriate

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vitest Guide](https://vitest.dev/guide/)
- [Supabase Documentation](https://supabase.com/docs)

## 🤝 Getting Help

- Check existing issues and documentation
- Ask questions in GitHub Discussions
- Be specific about the problem
- Include code samples and error messages

## 📝 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to Project Command Center! 🚀
