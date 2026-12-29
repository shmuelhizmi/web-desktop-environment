// Writes a React app with many typed components, so tsc and vite have real work.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";

const count = 800;
const dir = new URL("./src/gen/", import.meta.url);
rmSync(dir, { recursive: true, force: true });
mkdirSync(dir, { recursive: true });

for (let i = 0; i < count; i++) {
  writeFileSync(
    new URL(`Card${i}.tsx`, dir),
    `import { useMemo, useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";

type Row${i} = { id: number; name: string; tags: readonly string[] };
export type Card${i}Props = { title: string; rows: readonly Row${i}[] };

export function Card${i}({ title, rows }: Card${i}Props) {
  const [filter, setFilter] = useState("");
  const shown = useMemo(
    () => rows.filter((row) => row.name.includes(filter) || row.tags.some((tag) => tag === filter)),
    [rows, filter]
  );
  return (
    <Box sx={{ p: ${(i % 4) + 1}, display: "grid", gap: 1 }}>
      <Typography variant="h${(i % 6) + 1}">{title} ${i}</Typography>
      <TextField size="small" value={filter} onChange={(event) => setFilter(event.target.value)} />
      <Stack direction="row" spacing={${(i % 3) + 1}}>
        {shown.map((row) => (
          <Button key={row.id} variant="outlined" onClick={() => setFilter(row.name)}>
            {row.name}
          </Button>
        ))}
      </Stack>
    </Box>
  );
}
`
  );
}

const ids = Array.from({ length: count }, (_, i) => i);
writeFileSync(
  new URL("index.tsx", dir),
  `${ids.map((i) => `import { Card${i} } from "./Card${i}";`).join("\n")}

const rows = [{ id: 1, name: "one", tags: ["a"] }];
export const cards = [
${ids.map((i) => `  <Card${i} key={${i}} title="Card" rows={rows} />,`).join("\n")}
];
`
);
