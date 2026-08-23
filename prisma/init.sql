-- PostgreSQL Database Initialization Script for DecorHub
-- Multi-Vendor Event Decoration & Tent House Marketplace

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enums
CREATE TYPE "UserRole" AS ENUM ('CUSTOMER', 'VENDOR_OWNER', 'ADMIN');
CREATE TYPE "BookingStatus" AS ENUM ('INQUIRY_PENDING', 'QUOTE_SENT', 'CONFIRMED', 'SETUP_IN_PROGRESS', 'COMPLETED', 'CANCELLED');
CREATE TYPE "ItemCondition" AS ENUM ('MINT', 'GOOD', 'FAIR');
CREATE TYPE "ItemSetupStatus" AS ENUM ('PENDING', 'LOADED', 'INSTALLED', 'RETURNED');
CREATE TYPE "QuoteStatus" AS ENUM ('DRAFT', 'SENT', 'ACCEPTED', 'REJECTED', 'EXPIRED');
CREATE TYPE "PaymentType" AS ENUM ('ADVANCE', 'FINAL_SETTLEMENT', 'SECURITY_DEPOSIT', 'REFUND');
CREATE TYPE "PaymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'FAILED');
CREATE TYPE "PaymentMethod" AS ENUM ('UPI', 'CREDIT_CARD', 'DEBIT_CARD', 'NET_BANKING', 'CASH');
CREATE TYPE "EventType" AS ENUM ('WEDDING', 'BIRTHDAY', 'HALDI_MEHNDI', 'CORPORATE', 'RECEPTION', 'RELIGIOUS', 'ANNIVERSARY', 'OTHER');

-- Table: Users
CREATE TABLE "User" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "email" VARCHAR(255) UNIQUE NOT NULL,
    "phone" VARCHAR(20) UNIQUE NOT NULL,
    "name" VARCHAR(255) NOT NULL,
    "passwordHash" VARCHAR(255),
    "role" "UserRole" DEFAULT 'CUSTOMER',
    "language" VARCHAR(10) DEFAULT 'en',
    "avatar" TEXT,
    "address" TEXT,
    "city" VARCHAR(100),
    "pincode" VARCHAR(20),
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Vendors
CREATE TABLE "Vendor" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "userId" UUID UNIQUE NOT NULL REFERENCES "User"("id") ON DELETE CASCADE,
    "businessName" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) UNIQUE NOT NULL,
    "tagline" VARCHAR(255),
    "description" TEXT NOT NULL,
    "experienceYears" INT DEFAULT 5,
    "phone" VARCHAR(20) NOT NULL,
    "whatsapp" VARCHAR(20) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "address" TEXT NOT NULL,
    "landmark" VARCHAR(255),
    "city" VARCHAR(100) NOT NULL,
    "state" VARCHAR(100) NOT NULL,
    "pincode" VARCHAR(20) NOT NULL,
    "latitude" DOUBLE PRECISION,
    "longitude" DOUBLE PRECISION,
    "serviceRadiusKm" INT DEFAULT 35,
    "coverImage" TEXT NOT NULL,
    "avatar" TEXT NOT NULL,
    "galleryPhotos" TEXT[] DEFAULT '{}',
    "isGstVerified" BOOLEAN DEFAULT false,
    "gstNumber" VARCHAR(50),
    "rating" DOUBLE PRECISION DEFAULT 5.0,
    "reviewCount" INT DEFAULT 0,
    "startingPrice" DOUBLE PRECISION DEFAULT 5000.0,
    "isAvailable" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Categories
CREATE TABLE "Category" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "name" VARCHAR(100) NOT NULL,
    "nameHi" VARCHAR(100),
    "nameTe" VARCHAR(100),
    "nameTa" VARCHAR(100),
    "nameKn" VARCHAR(100),
    "nameMr" VARCHAR(100),
    "nameBn" VARCHAR(100),
    "nameGu" VARCHAR(100),
    "slug" VARCHAR(100) UNIQUE NOT NULL,
    "icon" VARCHAR(50) NOT NULL,
    "description" TEXT,
    "image" TEXT,
    "parentId" UUID REFERENCES "Category"("id"),
    "sortOrder" INT DEFAULT 0,
    "isActive" BOOLEAN DEFAULT true
);

-- Table: InventoryItems
CREATE TABLE "InventoryItem" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "vendorId" UUID NOT NULL REFERENCES "Vendor"("id") ON DELETE CASCADE,
    "categoryId" UUID NOT NULL REFERENCES "Category"("id"),
    "name" VARCHAR(255) NOT NULL,
    "sku" VARCHAR(100),
    "description" TEXT,
    "totalStock" INT DEFAULT 1,
    "availableStock" INT DEFAULT 1,
    "dailyRate" DOUBLE PRECISION NOT NULL,
    "securityDeposit" DOUBLE PRECISION DEFAULT 0.0,
    "setupTimeMinutes" INT DEFAULT 30,
    "dimensions" VARCHAR(100),
    "condition" "ItemCondition" DEFAULT 'MINT',
    "images" TEXT[] DEFAULT '{}',
    "isAvailable" BOOLEAN DEFAULT true,
    "minBookingDays" INT DEFAULT 1,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table: Packages
CREATE TABLE "Package" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "vendorId" UUID NOT NULL REFERENCES "Vendor"("id") ON DELETE CASCADE,
    "categoryId" UUID NOT NULL REFERENCES "Category"("id"),
    "name" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "setupTimeHours" DOUBLE PRECISION DEFAULT 3.0,
    "guestCapacity" INT,
    "includesItems" TEXT[] DEFAULT '{}',
    "images" TEXT[] DEFAULT '{}',
    "isFeatured" BOOLEAN DEFAULT false,
    "isAvailable" BOOLEAN DEFAULT true,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "unique_vendor_package_slug" UNIQUE ("vendorId", "slug")
);

-- Table: Bookings
CREATE TABLE "Booking" (
    "id" UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    "bookingNumber" VARCHAR(50) UNIQUE NOT NULL,
    "customerId" UUID NOT NULL REFERENCES "User"("id"),
    "vendorId" UUID NOT NULL REFERENCES "Vendor"("id"),
    "eventType" "EventType" NOT NULL,
    "eventStartDate" TIMESTAMP WITH TIME ZONE NOT NULL,
    "eventEndDate" TIMESTAMP WITH TIME ZONE NOT NULL,
    "guestCount" INT,
    "venueName" VARCHAR(255) NOT NULL,
    "venueAddress" TEXT NOT NULL,
    "venueLandmark" VARCHAR(255),
    "venueCity" VARCHAR(100) NOT NULL,
    "venuePincode" VARCHAR(20) NOT NULL,
    "venueLatitude" DOUBLE PRECISION,
    "venueLongitude" DOUBLE PRECISION,
    "status" "BookingStatus" DEFAULT 'INQUIRY_PENDING',
    "totalAmount" DOUBLE PRECISION DEFAULT 0.0,
    "advancePaid" DOUBLE PRECISION DEFAULT 0.0,
    "balanceDue" DOUBLE PRECISION DEFAULT 0.0,
    "specialInstructions" TEXT,
    "createdAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX "idx_vendor_city_pincode" ON "Vendor"("city", "pincode");
CREATE INDEX "idx_booking_status" ON "Booking"("status");
CREATE INDEX "idx_booking_dates" ON "Booking"("eventStartDate", "eventEndDate");
CREATE INDEX "idx_inventory_vendor" ON "InventoryItem"("vendorId");
