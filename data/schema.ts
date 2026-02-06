import z from "zod";
import rawUserData from "./users.json";
import rawProjectCasesData from "./project-cases.json";

const UserSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1),
});

const ProjectCaseSchema = z.object({
  expectedProject: z.string().min(1),
  expectedColumn: z.string().min(1),
  expectedCard: z.string().min(1),
  expectedTags: z.array(z.string().min(1)),
});
const CasesSchema = z.array(ProjectCaseSchema);

export type TestUser = z.infer<typeof UserSchema>;
export type ProjectCase = z.infer<typeof ProjectCaseSchema>;
export type ProjectCases = z.infer<typeof CasesSchema>;

export const TEST_USER = UserSchema.parse(rawUserData);
export const PROJECT_CASES = CasesSchema.parse(rawProjectCasesData);
