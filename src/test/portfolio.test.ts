import { describe, expect, it } from "vitest";
import { filterProjects, projectCategories, projects, profile } from "@/data/portfolio";
import { contactSchema } from "@/lib/contact-schema";
describe("Portfolio content rules",()=>{
  it("shows only the selected project category",()=>{
    for(const category of projectCategories.slice(1)) {
      const result=filterProjects(category);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(project=>project.category===category)).toBe(true);
      expect(result.length).toBeLessThan(projects.length);
    }
  });
  it("shows all projects for all work or an unknown filter",()=>{
    expect(filterProjects("All work")).toEqual(projects);
    expect(filterProjects("invalid")).toEqual(projects);
  });
  it("never presents sample projects as completed work or invented stacks",()=>{
    expect(projects.every(project=>project.sample && project.stack.length===0 && project.outcome.includes("not completed work"))).toBe(true);
  });
  it("uses the owner's supplied enquiry address",()=>{
    expect(profile.email).toBe("akshithagoud2204@gmail.com");
  });
});
describe("Contact validation",()=>{
  it("accepts a valid enquiry",()=>expect(contactSchema.safeParse({name:"Test visitor",email:"visitor@example.com",message:"I would like to discuss an idea."}).success).toBe(true));
  it("rejects missing names, invalid emails, and empty messages",()=>{
    const valid={name:"Test visitor",email:"visitor@example.com",message:"I would like to discuss an idea."};
    expect(contactSchema.safeParse({...valid,name:" "}).success).toBe(false);
    expect(contactSchema.safeParse({...valid,email:"not-an-email"}).success).toBe(false);
    expect(contactSchema.safeParse({...valid,message:" "}).success).toBe(false);
  });
});
