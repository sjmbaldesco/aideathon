import base from "./base.json";
import policeQuestioning from "./modules/police-questioning.json";
import safeSpacesSchool from "./modules/safe-spaces-school.json";
import studentFare from "./modules/student-fare.json";

/** The part of a release one subject contributes. Shapes are checked by `Release` in the schema. */
interface ContentModule {
  sources: unknown[];
  passages: unknown[];
  actions: unknown[];
  rules: unknown[];
  lessons: unknown[];
  questions: unknown[];
}

/** Import each file from ./modules and list it here. */
const modules: ContentModule[] = [studentFare, policeQuestioning, safeSpacesSchool];

const collect = (key: keyof ContentModule) => modules.flatMap((module) => module[key]);

/** The whole bundle, unvalidated. `buildContent` parses and checks it before anything is served. */
export const rawRelease: unknown = {
  ...base,
  sources: collect("sources"),
  passages: collect("passages"),
  actions: collect("actions"),
  rules: collect("rules"),
  lessons: collect("lessons"),
  questions: collect("questions"),
};
