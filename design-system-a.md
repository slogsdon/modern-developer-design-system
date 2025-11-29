# 1. Core Components

| Component        | Description (very short)                                                                 | Notable / Common Props (not exhaustive)                          |
|-----------------|------------------------------------------------------------------------------------------|------------------------------------------------------------------|
| Accordion       | Collapsible sections for showing/hiding content.                                         | `type` (`"single" \| "multiple"`), `collapsible`, `value`, `onValueChange` |
| Alert Dialog    | Destructive / high-stakes confirmation dialog.                                          | `open`, `onOpenChange`; structure with `AlertDialogTrigger`, `AlertDialogContent` |
| Alert           | Inline callout for success/warning/error/info states.                                   | `variant` (`"default"`, `"destructive"`), `title`, `children`    |
| Aspect Ratio    | Keeps content in a fixed width/height ratio.                                            | `ratio` (e.g. `16/9`)                                           |
| Avatar          | User avatar with image + text fallback.                                                 | `src`, `alt` on `AvatarImage`; `AvatarFallback` children         |
| Badge           | Small label / status pill.                                                              | `variant` (`"default"`, `"secondary"`, `"outline"`, …)           |
| Breadcrumb      | Shows navigation path (Home / Section / Page).                                          | Children: `BreadcrumbItem`, `BreadcrumbLink`, `BreadcrumbPage`   |
| Button Group    | Groups multiple buttons as a single control.                                            | Mostly layout; children are `Button`s                            |
| Button          | Primary action button component.                                                        | `variant`, `size`, `asChild`, `disabled`, `type`                 |
| Calendar        | Calendar view for selecting dates.                                                      | `mode` (`"single"`, `"multiple"`, `"range"`), `selected`, `onSelect` |
| Card            | Generic content container with header/body/footer.                                      | Structural: `CardHeader`, `CardContent`, `CardFooter`, `CardTitle` |
| Carousel        | Slider for cycling through items (images/cards).                                        | `opts` (if using Embla), controlled `index`/`setIndex` pattern   |
| Chart           | Prebuilt chart wrappers (usually around Recharts).                                      | `data`, config/series props depending on chart variant           |
| Checkbox        | Single boolean checkbox (supports indeterminate).                                       | `checked`, `defaultChecked`, `onCheckedChange`, `disabled`       |
| Collapsible     | Show/hide content with a toggle.                                                        | `open`, `defaultOpen`, `onOpenChange`                            |
| Combobox        | Input + dropdown list for searchable selection.                                         | `value`, `onValueChange`, `open`, `onOpenChange`, `placeholder`  |
| Command         | Command palette (à la VS Code).                                                         | Structure: `Command`, `CommandInput`, `CommandList`, `CommandItem` |
| Context Menu    | Right-click / long-press menu for an element.                                           | `open`, `onOpenChange`; `ContextMenuTrigger`, `ContextMenuContent` |
| Data Table      | Opinionated wrapper around Table + TanStack Table.                                      | `columns`, `data`, `pageSize`, `sorting`, `filtering`            |
| Date Picker     | Input with popover calendar.                                                            | `mode`, `selected`, `onSelect`, `fromDate`, `toDate`             |
| Dialog          | Generic modal dialog.                                                                   | `open`, `onOpenChange`; `DialogTrigger`, `DialogContent`         |
| Drawer          | Modal that slides from screen edge (often Vaul-based).                                  | `open`, `onOpenChange`, `direction`/`side`                       |
| Dropdown Menu   | Triggered menu with actions/options.                                                    | `open`, `onOpenChange`; `DropdownMenuTrigger`, `DropdownMenuItem` |
| Empty           | “No data” / empty state placeholder.                                                    | Usually children: icon, title, description                       |
| Field           | Form field wrapper for label, control, description, message.                            | `name` (field name), `className`; children for label/control     |
| Form            | Glue between UI controls and form lib (RHF/TanStack Form).                              | `onSubmit`, `defaultValues`, `resolver` (via chosen form lib)    |
| Hover Card      | Rich content popover on hover/focus.                                                    | `open`, `onOpenChange`, `openDelay`, `closeDelay`                |
| Input Group     | Groups input(s) with buttons/addons (e.g. search + button).                             | Layout wrapper; children are `Input`, `Button`, etc.             |
| Input OTP       | Multi-slot input for one-time codes.                                                    | `maxLength` / `length`, `value`, `onChange`                      |
| Input           | Styled text input (wraps `<input>`).                                                    | All native input props: `type`, `value`, `onChange`, `placeholder` |
| Item            | Generic list/menu item building block.                                                  | Often `onClick` / `onSelect`; usually used via children          |
| Kbd             | Keyboard shortcut badge (e.g. ⌘K).                                                      | Content via children; sometimes `keys` prop in variants          |
| Label           | Accessible label for form controls.                                                     | `htmlFor`, `className`                                          |
| Menubar         | App-style horizontal menu bar.                                                          | `Menubar`, `MenubarMenu`, `MenubarTrigger`, `MenubarItem`        |
| Native Select   | Styled wrapper around native `<select>`.                                                | `value`, `defaultValue`, `onChange`; children `<option>`         |
| Navigation Menu | Complex header nav with dropdown panels.                                                | `NavigationMenu`, `NavigationMenuList`, `NavigationMenuItem`     |
| Pagination      | Page navigation control (prev/next, numbered pages).                                    | `page`, `pageSize`, `total`, `onPageChange`                      |
| Popover         | Click/triggered floating panel for arbitrary content.                                   | `open`, `onOpenChange`, `side`, `align`                          |
| Progress        | Linear progress bar.                                                                    | `value`, `max` (default 100)                                     |
| Radio Group     | Group of mutually exclusive radio options.                                              | `value`, `onValueChange`; children `RadioGroupItem`              |
| Resizable       | Resizable panels (splitter).                                                            | `direction`, `minSize`, `maxSize`; `ResizableHandle` children    |
| Scroll Area     | Scrollable container with custom scrollbars.                                            | `type` (`"auto"`, `"scroll"`, `"hover"`), `scrollHideDelay`      |
| Select          | Custom dropdown select (Radix Select).                                                  | `value`, `defaultValue`, `onValueChange`; `SelectItem` children  |
| Separator       | Horizontal/vertical separator line.                                                     | `orientation`, `decorative`                                     |
| Sheet           | Side/bottom “sheet” overlay (like mobile drawers).                                      | `side`, `open`, `onOpenChange`; `SheetTrigger`, `SheetContent`   |
| Sidebar         | Layout + nav for sidebars.                                                              | `collapsible`/`defaultCollapsed`, `side` (left/right)            |
| Skeleton        | Animated placeholder for loading content.                                               | Size via `className`/style; typically no required props          |
| Slider          | Single/range slider for numeric values.                                                 | `min`, `max`, `step`, `value` (array), `onValueChange`           |
| Sonner          | Toast provider from `sonner` lib (`<Toaster />`).                                       | `position`, `richColors`, `duration` via provider props          |
| Spinner         | Loading spinner icon.                                                                   | `size`, `className`, `aria-label`                               |
| Switch          | Toggle switch for booleans.                                                             | `checked`, `defaultChecked`, `onCheckedChange`, `disabled`       |
| Table           | Basic table primitives (Table, Row, Cell, etc.).                                        | Mostly structural; combine with Data Table for advanced features |
| Tabs            | Tabbed interface for switching panels.                                                  | `defaultValue`/`value`, `onValueChange`; `TabsTrigger`, `TabsContent` |
| Textarea        | Multi-line text input.                                                                  | All native `<textarea>` props (`rows`, `value`, `onChange`, …)   |
| Toast           | Low-level toast primitive (often used via Sonner util).                                 | `title`, `description`, `action`, `variant`, `duration`          |
| Toggle Group    | Segmented control for single/multiple toggles.                                          | `type` (`"single"`, `"multiple"`), `value`, `onValueChange`      |
| Toggle          | Pressable toggle button.                                                                | `pressed`, `defaultPressed`, `onPressedChange`                   |
| Tooltip         | Small text hint on hover/focus.                                                         | `open`, `onOpenChange`, `side`, `align`                          |
| Typography      | Standardized prose/heading styles (e.g. `p`, `h1`, lists).                             | Usually just children + `className`                              |


# 2. UI Blocks & Templates (Section-level & Page-level)

> Ready-made blocks you drop into pages. Many overlap with the families above, but this table is framed around re-usable “chunks” of UI.

| Block / Template           | Description                                                               | Key Notes / Typical Usage                                            |
|---------------------------|---------------------------------------------------------------------------|---------------------------------------------------------------------|
| Hero Section Block        | Full-bleed hero with headline, subcopy and one or two CTAs.              | Top of landing pages; often uses `Button`, `Badge`, `Input` combos. |
| Header / Navbar Block     | Site header with logo + navigation + CTA/login.                          | Shared across pages; integrates `NavigationMenu` or simple links.   |
| Footer Block              | Bottom of site with link columns, socials, and legal text.               | Reused everywhere; use for primary and secondary nav links.         |
| Features Section Block    | Feature cards in 2–4 column grid.                                        | Built from `Card`, `Icon`, `Typography`; feed it a features array.  |
| Stats Section Block       | Big KPI numbers with short labels.                                       | Great after hero to build credibility.                              |
| Testimonials Section      | Single or multi-column testimonial layout.                               | Combines `Card`, `Avatar`, star icons, `Carousel` in some variants. |
| Pricing Section Block     | Multi-tier pricing table layout.                                         | Each tier is a `Card`; one tier usually visually highlighted.       |
| FAQ Section Block         | Accordion list of Q&A pairs.                                             | Uses `Accordion` + `AccordionItem`.                                 |
| Gallery / Media Section   | Image gallery or masonry grid.                                           | Composed of `Card` / `AspectRatio` + `Dialog` for lightbox.         |
| Logo Cloud Block          | Compact band of company logos.                                           | Often just `Image`/`Avatar` components in a responsive grid.        |
| Team Section Block        | Team member cards grid.                                                  | Uses `Avatar`, `Card`, `Typography` + social icon buttons.          |
| Contact Section Block     | Contact form + contact details.                                          | `Form`, `Input`, `Textarea` plus address/phone/email elements.      |
| Blog Preview Section      | Row/grid of blog post cards.                                             | Uses `Card` + `Badge` + `Button`; posts array from CMS.             |
| Auth – Login Block        | Centered login card with email/password fields.                          | Drop-in for `/login` page or modal; hook into auth logic.           |
| Auth – Register Block     | Similar to login with extra fields for signup.                           | Often sits alongside marketing copy or illustration.                |
| Auth – Forgot Password    | Single-field email form for reset link.                                  | Minimal UI; often links back to login page.                         |
| Dashboard Overview Block  | Top-of-dashboard layout: stats row + charts + table.                     | Combines `Card`, `Chart`, `DataTable`, `Tabs` etc.                  |
| Sidebar Layout Block      | Main layout with sidebar + header + scrollable content.                  | Uses `Sidebar`, `ScrollArea`, `Breadcrumb`, `Tabs`.                 |
| Activity / Timeline Block | Timeline of events/log entries.                                          | Uses stacked `Card`/`Separator` rows with timestamps.               |
| Kanban / List Blocks      | Kanban board or drag-drop task lists.                                   | Built around `ScrollArea`, `Card`, often `dnd-kit` + `Checkbox`.    |
| Product Grid Block        | E-commerce product listing grid.                                         | Cards with images, price, rating, quick-view triggers.              |
| Product Detail Block      | Detailed product page section (gallery + information + actions).         | Combines `Carousel`, `Tabs`, `Accordion`, `Form`.                   |
| Cart Panel Block          | Slide-over mini cart (sheet/drawer).                                     | `Sheet` + cart list; quick adjust and checkout link.                |
| Checkout Layout Block     | Two-column layout (forms + order summary).                               | Uses `Form`, `Card`, `RadioGroup`, `Input`, `Select`.               |
| Error / 404 Page Block    | Full page for “Not Found” or generic error.                              | Big error code, explanation, and “Go Home” button.                  |


# 3. Optional Sets (Marketing, Dashboard, E-commerce, etc.)

> These are *families of blocks* from compatible block libraries. They’re organized here into optional “sets” rather than core components.

| Block / Component Family  | Set / Category              | Brief Description                                                              | Pertinent Notes / Props (conceptual)                                |
|---------------------------|-----------------------------|-------------------------------------------------------------------------------|---------------------------------------------------------------------|
| Hero Section              | Marketing UI                | Large top-of-page hero banner with heading, subtext, and CTA.                | Content props: `title`, `subtitle`, primary/secondary CTA labels.   |
| Features Section          | Marketing UI                | Grid/list of key product features with icons and short descriptions.         | Usually takes array of `{icon, title, description}`.                |
| Pricing Component         | Marketing UI                | Multi-plan pricing tables/cards.                                             | Plans array: `{name, price, features[], highlighted}`.              |
| Testimonials Component    | Marketing UI                | Customer quotes & avatars for social proof.                                  | Testimonials array: `{quote, name, role, avatar}`.                  |
| Social Proof              | Marketing UI                | Logo cloud of companies that use your product.                               | Array of logos `{src, alt}`.                                        |
| Portfolio                 | Marketing UI                | Project / case-study grid.                                                   | Items: `{image, title, category, link}`.                            |
| Team Section              | Marketing UI                | Team member cards (photo, name, role).                                       | Members: `{name, role, image, socials}`.                            |
| CTA Section               | Marketing UI                | Standalone “Call to action” band with heading + button(s).                   | `heading`, `body`, CTA labels/links.                                |
| Logo Cloud                | Marketing UI                | Just the logo strip/grid alone.                                              | Logos array; often grayscale styles.                                |
| FAQ Component             | Marketing UI                | Accordion list of questions and answers.                                     | QA array: `{question, answer}`; uses Accordion internally.          |
| Gallery Component         | Marketing UI                | Image gallery/grid or lightbox carousel.                                     | Images array: `{src, alt}`; optional layout variant.                |
| Blog Component            | Marketing UI                | Blog / article preview cards.                                                | Posts array: `{title, summary, date, image, href}`.                 |
| About Us Page             | Marketing UI (page)         | Full “About” page template composed of multiple sections.                    | Content slots; sections for story, values, team, etc.               |
| Contact Us Page           | Marketing UI (page)         | Full contact page with form + contact info.                                  | Requires wiring form submit handler; props for address/contact text.|
| Navbar Component          | Marketing UI / Shared       | Site top navigation bar (logo + links + CTA).                                | Nav items array; responsive mobile menu state.                      |
| Footer Component          | Marketing UI / Shared       | Multi-column site footer with links & legal.                                 | Link groups array; optional newsletter form onSubmit handler.       |
| Login Page                | Marketing UI / Auth         | Standalone login form template.                                              | Fields for email/password; `onSubmit` callback.                     |
| Register Page             | Marketing UI / Auth         | Registration form page.                                                      | Fields for name/email/password/etc.; `onSubmit`.                    |
| Forgot Password Page      | Marketing UI / Auth         | Password reset request form template.                                        | Single email field; `onSubmit` for reset action.                    |
| Dashboard Shell           | Dashboard & Application     | Overall dashboard layout with sidebar + header + content area.               | Slots/props for nav items, page content, sidebar collapsed state.   |
| Application Shell         | Dashboard & Application     | General app shell (similar to dashboard, used beyond admin UIs).             | Same as above; may support multi-layout variants.                   |
| Charts Component          | Dashboard & Application     | Preconfigured chart widgets (line, bar, area, etc.).                         | `data`, chart variant, per-series config.                           |
| Widgets Component         | Dashboard & Application     | Set of small info cards / widgets for KPIs and quick actions.                | Array of widgets: `{title, value, change, icon}`.                   |
| Statistics Component      | Dashboard & Application     | Compact stats row/section emphasizing key numbers.                           | Similar to widgets but more number-focused.                         |
| Dashboard Dialog          | Dashboard & Application     | Dialog tuned for CRUD forms in dashboards.                                   | Uses `Dialog`; expects form fields; `onSubmit`.                     |
| Dashboard Dropdown        | Dashboard & Application     | Dropdown menu for user/profile/settings in header.                           | Menu items array: `{label, icon, onSelect/href}`.                   |
| Multi Step Form           | Dashboard & Application     | Wizard-style multi-step form.                                                | Steps array; `currentStep`, `onStepChange`, per-step schema.        |
| Dashboard Sidebar         | Dashboard & Application     | Sidebar nav tailored for admin panels.                                       | `items` array with nested sections; `collapsed` flag.               |
| Dashboard Header          | Dashboard & Application     | Dashboard top bar (title, search, actions, user menu).                       | Slots/props for `title`, search input, action buttons.              |
| Product Overview          | E-commerce UI               | Product detail layout (images, title, price, options, add-to-cart).          | `product` object: `{images, name, price, description, variants}`.   |
| Product Quick View        | E-commerce UI               | Modal with condensed product info + quick add-to-cart.                       | `product`, `open`, `onOpenChange`.                                  |
| Product Category          | E-commerce UI               | Category header/section for product listing pages.                           | `categoryName`, `description`, optional hero image.                 |
| Product List              | E-commerce UI               | Grid/list of product cards.                                                  | Products array; props for grid size, pagination hooks.              |
| Shopping Cart             | E-commerce UI               | Cart list view (items, quantities, totals).                                  | `items`, `onUpdateQty`, `onRemove`, `onCheckout`.                   |
| Offer Modal               | E-commerce UI               | Promo/newsletter modal (discount, signup, etc.).                             | `title`, `body`, optional email form `onSubmit`.                    |
| Checkout Page             | E-commerce UI (page)        | Full checkout layout (address + payment + summary).                          | Handler props for form submission; prefilled `cart`/`totals`.       |
| Product Reviews           | E-commerce UI               | Reviews list and rating summary.                                             | Reviews array `{rating, author, content, date}`; average rating.    |
| Order Summary             | E-commerce UI               | Cost breakdown card (subtotal, shipping, tax, total).                        | `subtotal`, `shipping`, `tax`, `discount`, `total`.                 |
| Category Filter           | E-commerce UI               | Filter sidebar/toolbar (category, price range, attributes).                  | Filter config; callbacks like `onFilterChange`.                     |
| Mega Footer               | E-commerce UI / Shared      | Large e-commerce footer with many columns + newsletter.                      | Rich link groups, newsletter form, social links.                    |
| Datatable Component       | Datatable UI Blocks         | Complex data table examples (filters, sort, pagination).                     | `columns`, `data`, `onRowClick`, server-side handlers.              |
| Bento Grid                | Bento Grid UI Blocks        | Stylish multi-size grid sections (bento layouts).                            | Items array with span/size metadata, e.g. `{title, span}`.          |