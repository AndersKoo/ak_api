import { gql } from "apollo-server";

export const typeDefs = gql`
  type AboutMe {
    id: ID!
    firstName: String!
    lastName: String!
    age: Int!
    occupation: String!
    workTitle: String!
    skills: [String!]!
    createdAt: String!
    updatedAt: String!
  }

  type Query {
    getAboutMe(id: ID!): AboutMe
    getAllAboutMe: [AboutMe!]!
  }

  type Mutation {
    createAboutMe(
      firstName: String!
      lastName: String!
      age: Int!
      occupation: String!
      workTitle: String!
      skills: [String!]!
    ): AboutMe!

    updateAboutMe(
      id: ID!
      firstName: String
      lastName: String
      age: Int
      occupation: String
      workTitle: String
      skills: [String!]
    ): AboutMe!

    deleteAboutMe(id: ID!): Boolean!
  }
`;
