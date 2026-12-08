# University scheduling assistant

A Persian-language Next.js workspace for planning a university timetable. Coordinators can review professors, lessons and classrooms, enter availability and restrictions, and step through schedule generation.

## Try the interface

```sh
npm ci
npm run dev
```

Open `http://localhost:3000/dashboard`. Visit `/professors` and `/classes` to inspect the available records, then open `/schedule/generate`. The wizard moves through semester, lessons, inputs, teachers and students before the generation step.

## Data sources

The [class and restriction stores](store) and parts of the [professor service](services/professorsService.tsx) use sample data in the frontend. Changes to these collections are useful for exploring the interface. Schedule queries use an HTTP service.

Set `NEXT_PUBLIC_API_URL` in `.env.local` for a compatible scheduling backend. The [schedule service](services/scheduleService.ts) appends `/api/schedules` to this value, so provide the backend origin for that call. Other services construct their own paths. Check the relevant service when connecting notifications or another module.

## Main entry points

[Scheduling wizard](app/schedule/generate) · [Restrictions](app/restrictions) · [Schedule results](app/schedule/result) · [UI components](components)
