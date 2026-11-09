# ADR 0002: Repository content and stateless bounded AI

Status: accepted for planning baseline · November 9, 2026

## Context

The initial corpus is tiny, accounts are unnecessary and personal stories should not persist. Source integrity matters more than infrastructure breadth.

## Decision

Next.js/TypeScript monolith, versioned Git content, deterministic rule/quiz modules, server-only OpenAI adapter and shared expiring abuse/budget counters. No server user/conversation database, hosted threads, public CMS, vector store or ingestion endpoint. Device progress is opt-in. Pin and evaluate versions at implementation.

## Alternatives and consequences

A separate API/database or hosted chatbot adds complexity without proven need. Add vector retrieval only for measured failures. Shared counters enforce cross-instance limits but add a dependency. Stateless repeats may incur costs; no exactly-once billing or durable conversation continuity is promised.

## Verification

API/content contracts, V06/V08–V10/V14–V18. Counter outage disables AI, preserves learning. [Architecture](../ARCHITECTURE.md).
