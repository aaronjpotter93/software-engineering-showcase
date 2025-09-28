# Spring Boot Backend Implementation Plan

## Overview
This document outlines the planned Spring Boot backend for the MJ Logistics Gaming CRM system. The backend will provide a robust, enterprise-grade API that integrates with the existing Vue.js frontend prototype.

## Technology Stack

### Core Framework
- **Spring Boot**: 3.x with Java 17+
- **Spring Security**: JWT-based authentication and authorization
- **Spring Data JPA**: Data persistence with Hibernate
- **Spring Web**: RESTful API endpoints
- **Spring Validation**: Input validation and error handling

### Database & Caching
- **Primary Database**: PostgreSQL for production
- **Development Database**: H2 in-memory database
- **Caching**: Redis for performance optimization
- **Migrations**: Flyway for database schema management

### Development Tools
- **Build Tool**: Maven or Gradle
- **Testing**: JUnit 5, Mockito, Testcontainers
- **Documentation**: OpenAPI 3.0 (Swagger)
- **Monitoring**: Spring Boot Actuator
- **Containerization**: Docker

## Project Structure

```
crm-backend/
├── src/
│   ├── main/
│   │   ├── java/com/mjlogistics/crm/
│   │   │   ├── CrmApplication.java
│   │   │   ├── config/
│   │   │   │   ├── SecurityConfig.java
│   │   │   │   ├── DatabaseConfig.java
│   │   │   │   └── CorsConfig.java
│   │   │   ├── controller/
│   │   │   │   ├── AuthController.java
│   │   │   │   ├── ContactController.java
│   │   │   │   ├── BusinessController.java
│   │   │   │   ├── OpportunityController.java
│   │   │   │   └── TicketController.java
│   │   │   ├── service/
│   │   │   │   ├── UserService.java
│   │   │   │   ├── ContactService.java
│   │   │   │   ├── BusinessService.java
│   │   │   │   └── OpportunityService.java
│   │   │   ├── repository/
│   │   │   │   ├── UserRepository.java
│   │   │   │   ├── ContactRepository.java
│   │   │   │   └── BusinessRepository.java
│   │   │   ├── entity/
│   │   │   │   ├── User.java
│   │   │   │   ├── Contact.java
│   │   │   │   ├── Business.java
│   │   │   │   └── Opportunity.java
│   │   │   ├── dto/
│   │   │   │   ├── LoginRequest.java
│   │   │   │   ├── LoginResponse.java
│   │   │   │   └── ContactDto.java
│   │   │   ├── security/
│   │   │   │   ├── JwtTokenProvider.java
│   │   │   │   └── UserDetailsServiceImpl.java
│   │   │   └── exception/
│   │   │       ├── GlobalExceptionHandler.java
│   │   │       └── CustomExceptions.java
│   │   └── resources/
│   │       ├── application.yml
│   │       ├── application-dev.yml
│   │       ├── application-prod.yml
│   │       └── db/migration/
│   │           ├── V1__Create_initial_schema.sql
│   │           └── V2__Add_sample_data.sql
│   └── test/
│       └── java/com/mjlogistics/crm/
│           ├── controller/
│           ├── service/
│           └── integration/
├── pom.xml
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Core Entities & Data Model

### User Entity
```java
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String username;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(nullable = false)
    private String password;
    
    @Enumerated(EnumType.STRING)
    private UserRole role;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "last_login")
    private LocalDateTime lastLogin;
    
    // Getters, setters, constructors
}
```

### Contact Entity
```java
@Entity
@Table(name = "contacts")
public class Contact {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "first_name", nullable = false)
    private String firstName;
    
    @Column(name = "last_name", nullable = false)
    private String lastName;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    private String phone;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "business_id")
    private Business business;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Getters, setters, constructors
}
```

### Business Entity
```java
@Entity
@Table(name = "businesses")
public class Business {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    private String industry;
    
    private String address;
    
    private String phone;
    
    @Enumerated(EnumType.STRING)
    private BusinessStatus status;
    
    @OneToMany(mappedBy = "business", cascade = CascadeType.ALL)
    private List<Contact> contacts;
    
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    
    // Getters, setters, constructors
}
```

## API Endpoints

### Authentication
```
POST /api/auth/login          # User login
POST /api/auth/register       # User registration
POST /api/auth/refresh        # Refresh JWT token
POST /api/auth/logout         # User logout
```

### Contacts
```
GET    /api/contacts          # List all contacts
POST   /api/contacts          # Create new contact
GET    /api/contacts/{id}     # Get contact by ID
PUT    /api/contacts/{id}     # Update contact
DELETE /api/contacts/{id}     # Delete contact
GET    /api/contacts/search   # Search contacts
```

### Businesses
```
GET    /api/businesses        # List all businesses
POST   /api/businesses        # Create new business
GET    /api/businesses/{id}   # Get business by ID
PUT    /api/businesses/{id}   # Update business
DELETE /api/businesses/{id}   # Delete business
GET    /api/businesses/search # Search businesses
```

### Opportunities
```
GET    /api/opportunities     # List all opportunities
POST   /api/opportunities     # Create new opportunity
GET    /api/opportunities/{id} # Get opportunity by ID
PUT    /api/opportunities/{id} # Update opportunity
DELETE /api/opportunities/{id} # Delete opportunity
GET    /api/opportunities/pipeline # Get sales pipeline
```

## Security Implementation

### JWT Authentication
```java
@Component
public class JwtTokenProvider {
    
    @Value("${jwt.secret}")
    private String jwtSecret;
    
    @Value("${jwt.expiration}")
    private long jwtExpiration;
    
    public String generateToken(Authentication authentication) {
        UserDetails userDetails = (UserDetails) authentication.getPrincipal();
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + jwtExpiration);
        
        return Jwts.builder()
                .setSubject(userDetails.getUsername())
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(SignatureAlgorithm.HS512, jwtSecret)
                .compact();
    }
    
    public String getUsernameFromToken(String token) {
        Claims claims = Jwts.parser()
                .setSigningKey(jwtSecret)
                .parseClaimsJws(token)
                .getBody();
        
        return claims.getSubject();
    }
    
    public boolean validateToken(String token) {
        try {
            Jwts.parser().setSigningKey(jwtSecret).parseClaimsJws(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }
}
```

### Security Configuration
```java
@Configuration
@EnableWebSecurity
@EnableMethodSecurity
public class SecurityConfig {
    
    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
            .csrf(csrf -> csrf.disable())
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .authorizeHttpRequests(authz -> authz
                .requestMatchers("/api/auth/**").permitAll()
                .requestMatchers("/api/public/**").permitAll()
                .anyRequest().authenticated()
            )
            .sessionManagement(session -> session
                .sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);
        
        return http.build();
    }
    
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
}
```

## Database Configuration

### Application Properties
```yaml
# application.yml
spring:
  profiles:
    active: dev
  datasource:
    url: jdbc:postgresql://localhost:5432/crm_db
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
    driver-class-name: org.postgresql.Driver
  
  jpa:
    hibernate:
      ddl-auto: validate
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect
        format_sql: true
  
  flyway:
    enabled: true
    locations: classpath:db/migration
    baseline-on-migrate: true

# JWT Configuration
jwt:
  secret: ${JWT_SECRET:your-secret-key}
  expiration: 86400000 # 24 hours

# Server Configuration
server:
  port: 8080
  servlet:
    context-path: /api
```

### Database Migrations
```sql
-- V1__Create_initial_schema.sql
CREATE TABLE users (
    id BIGSERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP
);

CREATE TABLE businesses (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    industry VARCHAR(100),
    address TEXT,
    phone VARCHAR(20),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE contacts (
    id BIGSERIAL PRIMARY KEY,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20),
    business_id BIGINT REFERENCES businesses(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE opportunities (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    value DECIMAL(15,2),
    stage VARCHAR(50) NOT NULL,
    contact_id BIGINT REFERENCES contacts(id),
    user_id BIGINT REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Testing Strategy

### Unit Tests
- Service layer testing with Mockito
- Repository layer testing with @DataJpaTest
- Controller testing with @WebMvcTest

### Integration Tests
- Full application context testing
- Database integration testing
- API endpoint testing

### Test Configuration
```java
@TestConfiguration
public class TestConfig {
    
    @Bean
    public DataSource dataSource() {
        return new EmbeddedDatabaseBuilder()
            .setType(EmbeddedDatabaseType.H2)
            .addScript("classpath:db/migration/V1__Create_initial_schema.sql")
            .addScript("classpath:test-data.sql")
            .build();
    }
}
```

## Docker Configuration

### Dockerfile
```dockerfile
FROM openjdk:17-jdk-slim

WORKDIR /app

COPY target/crm-backend-*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
```

### Docker Compose
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=docker
      - DB_HOST=postgres
      - DB_PORT=5432
      - DB_NAME=crm_db
      - DB_USERNAME=crm_user
      - DB_PASSWORD=crm_password
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:15
    environment:
      - POSTGRES_DB=crm_db
      - POSTGRES_USER=crm_user
      - POSTGRES_PASSWORD=crm_password
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"

volumes:
  postgres_data:
```

## Implementation Timeline

### Phase 1: Foundation (Week 1-2)
- [ ] Spring Boot project setup
- [ ] Basic configuration and dependencies
- [ ] Database schema design
- [ ] Entity classes and repositories

### Phase 2: Core API (Week 3-4)
- [ ] REST controllers for all entities
- [ ] Service layer implementation
- [ ] Basic CRUD operations
- [ ] Input validation and error handling

### Phase 3: Security & Authentication (Week 5-6)
- [ ] JWT token implementation
- [ ] Spring Security configuration
- [ ] User authentication and authorization
- [ ] Role-based access control

### Phase 4: Integration & Testing (Week 7-8)
- [ ] Frontend-backend integration
- [ ] API testing and validation
- [ ] Performance optimization
- [ ] Documentation and deployment

## Next Steps

1. **Set up Spring Boot project** with required dependencies
2. **Design database schema** and create JPA entities
3. **Implement basic CRUD operations** for all entities
4. **Add JWT authentication** and security features
5. **Integrate with Vue.js frontend** using Axios
6. **Test and optimize** the complete system
7. **Deploy and monitor** in production environment

This Spring Boot backend will provide a robust, scalable foundation for the CRM system, meeting all the enterprise requirements outlined in the original specifications.
