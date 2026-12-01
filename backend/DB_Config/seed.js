import mongoose from "mongoose";
import { Todo } from "./schemas.js";
import dotenv from "dotenv";
export const todos = [
  {
    title: "Learn React Basics",
    description: "Study React components, JSX, props, and state management.",
  },
  {
    title: "Master JavaScript",
    description:
      "Practice JavaScript variables, functions, arrays, and objects.",
  },
  {
    title: "Learn Node.js",
    description:
      "Understand Node.js fundamentals and its asynchronous runtime.",
  },
  {
    title: "Build REST API",
    description: "Create a REST API using Express.js with CRUD operations.",
  },
  {
    title: "Study MongoDB",
    description: "Learn MongoDB collections, documents, queries, and indexes.",
  },
  {
    title: "Practice TypeScript",
    description:
      "Explore TypeScript types, interfaces, generics, and functions.",
  },
  {
    title: "Learn Git Basics",
    description: "Practice Git commands for managing source code and commits.",
  },
  {
    title: "Explore Next.js",
    description:
      "Learn Next.js routing, layouts, server components, and rendering.",
  },
  {
    title: "Build Todo App",
    description: "Develop a complete Todo application with React and Express.",
  },
  {
    title: "Study CSS Grid",
    description:
      "Practice creating responsive layouts using CSS Grid properties.",
  },
  {
    title: "Learn Flexbox",
    description: "Understand CSS Flexbox alignment, direction, and spacing.",
  },
  {
    title: "Explore Tailwind",
    description:
      "Build responsive user interfaces using Tailwind CSS utilities.",
  },
  {
    title: "Read Tech Books",
    description: "Spend thirty minutes reading a software development book.",
  },
  {
    title: "Practice Coding",
    description:
      "Solve three programming challenges to improve problem-solving skills.",
  },
  {
    title: "Build Portfolio",
    description:
      "Create a personal portfolio website showcasing completed projects.",
  },
  {
    title: "Learn Prisma",
    description:
      "Explore Prisma models, migrations, relationships, and queries.",
  },
  {
    title: "Study SQL Joins",
    description:
      "Practice INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL JOIN queries.",
  },
  {
    title: "Learn Docker",
    description: "Understand Docker images, containers, volumes, and networks.",
  },
  {
    title: "Explore Kafka",
    description:
      "Study Kafka brokers, topics, partitions, producers, and consumers.",
  },
  {
    title: "Practice Testing",
    description:
      "Write unit tests and integration tests for your backend application.",
  },
  {
    title: "Learn React Hooks",
    description:
      "Practice useState, useEffect, useRef, and custom React hooks.",
  },
  {
    title: "Study Redux Toolkit",
    description:
      "Learn how to manage global application state using Redux Toolkit.",
  },
  {
    title: "Build Login Page",
    description:
      "Create a responsive login page with form validation and error handling.",
  },
  {
    title: "Add User Auth",
    description:
      "Implement user registration, login, and authentication functionality.",
  },
  {
    title: "Study JWT Tokens",
    description:
      "Understand JSON Web Tokens and implement secure authentication.",
  },
  {
    title: "Learn API Calls",
    description: "Practice sending HTTP requests using Fetch API and Axios.",
  },
  {
    title: "Explore WebSockets",
    description: "Build real-time communication features using WebSockets.",
  },
  {
    title: "Learn GraphQL",
    description: "Explore GraphQL schemas, queries, mutations, and resolvers.",
  },
  {
    title: "Build Chat App",
    description:
      "Develop a real-time messaging application with user authentication.",
  },
  {
    title: "Study API Security",
    description:
      "Learn about CORS, rate limiting, input validation, and secure APIs.",
  },
  {
    title: "Learn React Native",
    description:
      "Explore React Native components, styling, and mobile navigation.",
  },
  {
    title: "Build Mobile App",
    description: "Create a mobile application using React Native and Expo.",
  },
  {
    title: "Study Expo Router",
    description:
      "Learn file-based navigation and nested layouts using Expo Router.",
  },
  {
    title: "Learn Mobile UI",
    description:
      "Practice designing responsive and accessible mobile interfaces.",
  },
  {
    title: "Explore Figma",
    description:
      "Learn how to create wireframes, prototypes, and reusable components.",
  },
  {
    title: "Practice UI Design",
    description:
      "Design a clean dashboard interface with consistent spacing and typography.",
  },
  {
    title: "Build Dashboard",
    description:
      "Create an admin dashboard with charts, statistics, and data tables.",
  },
  {
    title: "Learn Animations",
    description:
      "Practice creating smooth interface animations using CSS transitions.",
  },
  {
    title: "Study Accessibility",
    description:
      "Improve application accessibility using semantic HTML and ARIA attributes.",
  },
  {
    title: "Explore Nginx",
    description:
      "Learn Nginx reverse proxy configuration and load balancing fundamentals.",
  },
  {
    title: "Learn CI/CD",
    description:
      "Understand continuous integration and deployment using GitHub Actions.",
  },
  {
    title: "Deploy Backend",
    description:
      "Deploy an Express.js backend application to a cloud hosting platform.",
  },
  {
    title: "Deploy Frontend",
    description:
      "Publish your React application and configure its production environment.",
  },
  {
    title: "Study Linux",
    description:
      "Practice Linux commands for file management and system administration.",
  },
  {
    title: "Learn Bash",
    description:
      "Write simple Bash scripts to automate repetitive development tasks.",
  },
  {
    title: "Explore Postgres",
    description:
      "Learn PostgreSQL database design, constraints, indexes, and transactions.",
  },
  {
    title: "Practice Queries",
    description:
      "Write SQL queries to retrieve, filter, group, and update database records.",
  },
  {
    title: "Study Database",
    description:
      "Understand database normalization and entity relationship diagrams.",
  },
  {
    title: "Learn Redis",
    description:
      "Explore Redis caching, data structures, expiration, and persistence.",
  },
  {
    title: "Build Blog App",
    description:
      "Develop a blog platform with posts, comments, and user authentication.",
  },
  {
    title: "Write Clean Code",
    description:
      "Refactor existing code to improve readability and maintainability.",
  },
  {
    title: "Study Algorithms",
    description:
      "Practice searching, sorting, recursion, and algorithm complexity.",
  },
  {
    title: "Learn Data Types",
    description: "Understand primitive and reference data types in JavaScript.",
  },
  {
    title: "Practice Promises",
    description:
      "Master JavaScript promises, async functions, and error handling.",
  },
  {
    title: "Study Closures",
    description:
      "Understand lexical scope, closures, and execution contexts in JavaScript.",
  },
  {
    title: "Learn OOP Basics",
    description:
      "Practice classes, inheritance, encapsulation, and polymorphism.",
  },
  {
    title: "Explore SOLID",
    description:
      "Study SOLID principles and apply them to backend application design.",
  },
  {
    title: "Build Weather App",
    description:
      "Create a weather application that retrieves data from a public API.",
  },
  {
    title: "Learn API Design",
    description:
      "Design consistent REST endpoints with proper HTTP status codes.",
  },
  {
    title: "Study Middleware",
    description:
      "Understand Express middleware and build reusable request handlers.",
  },
  {
    title: "Learn Validation",
    description:
      "Implement request validation using reusable schemas and error messages.",
  },
  {
    title: "Practice Mongoose",
    description:
      "Explore Mongoose schemas, models, validation, and document methods.",
  },
  {
    title: "Study Indexes",
    description:
      "Learn how database indexes improve query performance and efficiency.",
  },
  {
    title: "Learn Aggregation",
    description:
      "Practice MongoDB aggregation pipelines for data analysis and reporting.",
  },
  {
    title: "Build E-commerce",
    description:
      "Create an online store with products, carts, orders, and payments.",
  },
  {
    title: "Study File Uploads",
    description:
      "Implement secure image and document uploads in an Express application.",
  },
  {
    title: "Learn Multer",
    description:
      "Practice handling multipart form data and uploading files with Multer.",
  },
  {
    title: "Explore Cloudinary",
    description:
      "Learn how to upload, store, and manage images using Cloudinary.",
  },
  {
    title: "Study Error Handling",
    description:
      "Build centralized error handling middleware for your Express application.",
  },
  {
    title: "Learn Logging",
    description:
      "Implement structured application logging and monitor backend errors.",
  },
  {
    title: "Explore Monitoring",
    description:
      "Learn how to monitor application health, performance, and availability.",
  },
  {
    title: "Study Networking",
    description:
      "Understand IP addresses, DNS, ports, HTTP, and network protocols.",
  },
  {
    title: "Learn HTTP Basics",
    description:
      "Explore HTTP methods, headers, status codes, and request-response cycles.",
  },
  {
    title: "Study HTTPS",
    description:
      "Understand TLS certificates and secure communication over HTTPS.",
  },
  {
    title: "Explore Microservices",
    description:
      "Learn microservice architecture and communication between independent services.",
  },
  {
    title: "Study RabbitMQ",
    description:
      "Understand message queues, exchanges, routing keys, and consumers.",
  },
  {
    title: "Learn GitHub Actions",
    description:
      "Create automated workflows for testing and deploying your applications.",
  },
  {
    title: "Practice Git Branches",
    description:
      "Learn branching, merging, rebasing, and resolving Git conflicts.",
  },
  {
    title: "Write Documentation",
    description:
      "Document application setup instructions, endpoints, and development workflows.",
  },
  {
    title: "Update README",
    description:
      "Improve your project README with installation steps and usage examples.",
  },
  {
    title: "Learn Code Review",
    description:
      "Practice reviewing pull requests and providing constructive feedback.",
  },
  {
    title: "Build Expense App",
    description:
      "Develop an expense tracker with categories, budgets, and transaction history.",
  },
  {
    title: "Study App Security",
    description:
      "Explore common application vulnerabilities and secure coding practices.",
  },
  {
    title: "Learn OWASP Top",
    description:
      "Study common web application security risks and how to prevent them.",
  },
  {
    title: "Practice Debugging",
    description:
      "Use browser developer tools and debugging techniques to find application errors.",
  },
  {
    title: "Learn Unit Tests",
    description:
      "Write isolated tests for application functions and business logic.",
  },
  {
    title: "Study Integration",
    description:
      "Test how frontend, backend, and database components work together.",
  },
  {
    title: "Explore Playwright",
    description:
      "Automate browser interactions and test important application user journeys.",
  },
  {
    title: "Learn Jest",
    description:
      "Practice writing JavaScript unit tests using Jest testing utilities.",
  },
  {
    title: "Study Performance",
    description: "Optimize frontend rendering and backend response times.",
  },
  {
    title: "Learn Caching",
    description:
      "Implement caching strategies to reduce unnecessary database queries.",
  },
  {
    title: "Build Task Board",
    description:
      "Create a task management board with drag and drop functionality.",
  },
  {
    title: "Study Pagination",
    description:
      "Implement pagination, filtering, and sorting for large datasets.",
  },
  {
    title: "Learn Search",
    description:
      "Build efficient search functionality with filtering and keyword matching.",
  },
  {
    title: "Explore TypeORM",
    description:
      "Learn how to manage relational databases using TypeORM and entities.",
  },
  {
    title: "Study Transactions",
    description:
      "Understand database transactions and maintain data consistency.",
  },
  {
    title: "Learn Webhooks",
    description:
      "Implement webhooks to receive real-time events from external services.",
  },
  {
    title: "Build Booking App",
    description:
      "Create a booking platform with available schedules and reservation management.",
  },
  {
    title: "Learn State Context",
    description: "Practice sharing application state using React Context API.",
  },
  {
    title: "Study Custom Hooks",
    description:
      "Create reusable React hooks for managing common application functionality.",
  },
  {
    title: "Explore Server Actions",
    description:
      "Understand server actions and form handling in modern Next.js applications.",
  },
  {
    title: "Plan Capstone App",
    description:
      "Define project requirements, user roles, database entities, and application architecture.",
  },
];

dotenv.config();
export const seedTodos = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);

    const result = await Todo.insertMany(todos);

    console.log(`${result.length} todos inserted successfully!`);
  } catch (error) {
    console.error("Seeding failed:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedTodos();
