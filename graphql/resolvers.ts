import AboutMe, { IAboutMe } from "../models/AboutMe";

export const resolvers = {
  Query: {
    async getAboutMe(_: any, { id }: { id: string }): Promise<IAboutMe | null> {
      return await AboutMe.findById(id);
    },
  },
  Mutation: {
    async createAboutMe(
      _: any,
      {
        firstName,
        lastName,
        age,
        occupation,
        workTitle,
        skills,
      }: {
        firstName: string;
        lastName: string;
        age: number;
        occupation: string;
        workTitle: string;
        skills: string[];
      }
    ): Promise<IAboutMe> {
      const aboutMe = new AboutMe({
        firstName,
        lastName,
        age,
        occupation,
        workTitle,
        skills,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      return await aboutMe.save();
    },

    async updateAboutMe(
      _: any,
      { id, ...updateData }: { id: string; [key: string]: any }
    ): Promise<IAboutMe | null> {
      updateData.updatedAt = new Date();
      return await AboutMe.findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      });
    },

    async deleteAboutMe(_: any, { id }: { id: string }): Promise<boolean> {
      const result = await AboutMe.findByIdAndDelete(id);
      return result !== null;
    },
  },
};
