# Implementation Plan: LMS Design System

## Overview

This implementation plan breaks down the LMS Design System into discrete, actionable tasks. We'll start by establishing the foundation (design tokens and global styles), then build reusable components, and finally apply them to the Login page and Admin Dashboard. Each task builds incrementally to ensure the system works at every step.

## Tasks

- [x] 1. Set up design token system and global styles
  - Create `src/styles/tokens.css` with all CSS custom properties for colors, typography, spacing, borders, and shadows
  - Create `src/styles/global.css` with CSS reset and base styles
  - Import both files in `src/main.jsx` to make them available globally
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 9.1, 9.2, 9.3, 9.4, 9.5_

- [ ] 2. Create Button component
  - [x] 2.1 Implement Button component with variants and sizes
    - Create `src/components/ui/Button/Button.jsx` with props for variant, size, disabled, loading, type, onClick, children, className
    - Create `src/components/ui/Button/Button.module.css` with styles for all variants (primary, secondary, danger), sizes (sm, md, lg), and states (hover, active, focus, disabled, loading)
    - Implement loading spinner indicator
    - Use design tokens from tokens.css for all styling values
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 10.2, 10.4_

  - [ ]* 2.2 Write property test for Button variant rendering
    - **Property 2: Button Variant Rendering**
    - **Validates: Requirements 2.1**

  - [ ]* 2.3 Write property test for Button size rendering
    - **Property 3: Button Size Rendering**
    - **Validates: Requirements 2.2**

  - [ ]* 2.4 Write property test for Button disabled state
    - **Property 4: Button Disabled State**
    - **Validates: Requirements 2.5**

  - [ ]* 2.5 Write unit tests for Button component
    - Test loading state displays spinner
    - Test hover and focus states
    - Test custom className prop application
    - _Requirements: 2.4, 2.6_

- [ ] 3. Create Input component
  - [x] 3.1 Implement Input component with validation states
    - Create `src/components/ui/Input/Input.jsx` with props for type, label, value, onChange, placeholder, error, disabled, required, className
    - Create `src/components/ui/Input/Input.module.css` with styles for all states (default, focus, error, disabled)
    - Implement proper label-input association using htmlFor and id
    - Display error message below input when error prop is provided
    - Use design tokens for all styling values
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 10.2, 10.3, 10.5_

  - [ ]* 3.2 Write property test for Input error display
    - **Property 6: Input Error Display**
    - **Validates: Requirements 3.6**

  - [ ]* 3.3 Write property test for Input label association
    - **Property 7: Input Label Association**
    - **Validates: Requirements 10.3**

  - [ ]* 3.4 Write unit tests for Input component
    - Test onChange handler is called
    - Test disabled state prevents interaction
    - Test placeholder text display
    - Test required attribute
    - _Requirements: 3.4, 3.5_

- [ ] 4. Create Card component
  - [x] 4.1 Implement Card component with optional sections
    - Create `src/components/ui/Card/Card.jsx` with props for header, children, footer, hoverable, className
    - Create `src/components/ui/Card/Card.module.css` with styles for container, header, body, footer, and hover effect
    - Conditionally render header and footer sections only when provided
    - Use design tokens for padding, border radius, and shadow
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

  - [ ]* 4.2 Write property test for Card structure rendering
    - **Property 8: Card Structure Rendering**
    - **Validates: Requirements 4.1, 4.2, 4.3, 4.4**

  - [ ]* 4.3 Write unit tests for Card component
    - Test optional sections are omitted when not provided
    - Test hoverable prop adds hover class
    - Test custom className prop application
    - _Requirements: 4.2, 4.3, 4.5_

- [x] 5. Checkpoint - Verify component library
  - Ensure all components render correctly in isolation
  - Verify design tokens are being used consistently
  - Test components in different states manually
  - Ask the user if questions arise

- [ ] 6. Apply design system to Login page
  - [x] 6.1 Refactor Login page to use design system components
    - Update `src/pages/Admin/Login.jsx` to use Input component for email and password fields
    - Update Login page to use Button component for submit button
    - Update Login page to use Card component to contain the form
    - Create `src/pages/Admin/Login.module.css` for page-specific layout styles (centering, background)
    - Ensure responsive layout works on mobile, tablet, and desktop
    - Display application title/logo prominently
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7_

  - [ ]* 6.2 Write unit tests for Login page
    - Test form submission with valid credentials
    - Test loading state during submission
    - Test error display for invalid credentials
    - _Requirements: 5.6_

- [ ] 7. Apply design system to Admin Dashboard
  - [x] 7.1 Refactor Dashboard to use design system components
    - Update `src/pages/Admin/Dashboard.jsx` to use Card component for statistics display
    - Create `src/pages/Admin/Dashboard.module.css` for responsive grid layout
    - Style student count card with icon
    - Style course count card with icon
    - Implement responsive grid that adapts to mobile, tablet, and desktop
    - Use design tokens for spacing and layout
    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 6.6, 6.7_

  - [ ]* 7.2 Write unit tests for Dashboard
    - Test statistics cards render with correct data
    - Test responsive grid layout at different breakpoints
    - Test number formatting for readability
    - _Requirements: 6.6, 6.7_

- [ ] 8. Apply design system to Navbar
  - [x] 8.1 Refactor Navbar to use design system
    - Update `src/components/Navbar.jsx` to use design tokens for colors and spacing
    - Create `src/components/Navbar.module.css` for navbar-specific styles
    - Implement sticky positioning at top of page
    - Style navigation links with hover and active states
    - Style logout button using Button component
    - Implement responsive mobile menu (hamburger menu for small screens)
    - Highlight active/current page link
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 7.5, 7.6, 7.7, 7.8_

  - [ ]* 8.2 Write unit tests for Navbar
    - Test navigation links render based on user role
    - Test logout button triggers signOut
    - Test active link highlighting
    - Test responsive menu toggle
    - _Requirements: 7.4, 7.7, 7.8_

- [ ] 9. Implement responsive layout utilities
  - [x] 9.1 Create responsive layout helper classes
    - Add responsive grid utilities to `src/styles/global.css`
    - Define breakpoint media queries (mobile < 640px, tablet 640-1024px, desktop > 1024px)
    - Create utility classes for common responsive patterns (stack on mobile, grid on desktop)
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.5_

  - [ ]* 9.2 Write property test for responsive breakpoints
    - **Property 9: Responsive Breakpoint Application**
    - **Validates: Requirements 8.1, 8.3, 8.4, 8.5**

- [ ] 10. Accessibility audit and improvements
  - [ ] 10.1 Verify and improve accessibility compliance
    - Test all interactive elements with keyboard navigation
    - Verify focus states are visible on all components
    - Test color contrast ratios using browser dev tools or automated tools
    - Add aria-labels where needed for screen reader support
    - Test form error announcements with screen reader
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_

  - [ ]* 10.2 Write property test for color contrast compliance
    - **Property 10: Color Contrast Compliance**
    - **Validates: Requirements 10.1**

  - [ ]* 10.3 Write property test for focus state visibility
    - **Property 11: Focus State Visibility**
    - **Validates: Requirements 10.2**

- [ ] 11. Final checkpoint - Complete system verification
  - Test entire application flow from login to dashboard navigation
  - Verify responsive behavior on multiple devices/screen sizes
  - Verify all components use design tokens consistently
  - Ensure all tests pass
  - Ask the user if questions arise

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Components should be built and tested incrementally
- Design tokens should be used consistently throughout all components
- Responsive design should be tested at each major breakpoint
- Accessibility should be considered at every step, not just at the end
