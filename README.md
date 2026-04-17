# Crochet Class Manager

This is a Next.js app to help manage your crochet classes.

It currently supports:
- Student entries
- Attendance tracking
- Invoice tracking at a fixed hourly rate (`₹100/hour`)

The current version uses local mock data so you can build the UI and flow first.
Firebase integration can be added next for real-time storage and authentication.

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/page.tsx` - dashboard UI
- `src/lib/mockData.ts` - temporary sample data
- `src/types/index.ts` - shared TypeScript models

## Next Step (Firebase)

When you're ready, we can integrate Firebase for:
- Persistent student records
- Attendance writes/updates
- Invoice generation and payment status updates
