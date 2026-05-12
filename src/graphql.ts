import { createYoga, createSchema } from "graphql-yoga";
import { getUserByBearerToken } from "./auth";
import { canMakeRequest, consumeToken } from "./services/bucket.service";

const typeDefs = /* GraphQL */ `
  type User {
    id: Int!
    name: String!
    tokens: Int!
  }

  type PixResponse {
    message: String!
    tokensLeft: Int!
    owner: String
    pixKey: String
  }

  type Query {
    me: User
  }

  type Mutation {
    queryPix(pixKey: String!): PixResponse!
  }
`;

const resolvers = {
  Query: {
    me: (_: any, __: any, context: any) => {
      const user = context.user;

      if (!user) {
        throw new Error("Unauthorized");
      }

      return {
        id: user.id,
        name: user.name,
        tokens: user.bucket.tokens
      };
    }
  },

  Mutation: {
    queryPix: (_: any, args: any, context: any) => {
      const user = context.user;

      if (!user) {
        throw new Error("Unauthorized");
      }

      if (!canMakeRequest(user)) {
        throw new Error("Limite de consultas atingido");
      }

      const pixKeyExists = args.pixKey === "teste@pix.com";

      if (!pixKeyExists) {
        consumeToken(user);

        return {
          message: "Chave Pix não encontrada",
          tokensLeft: user.bucket.tokens
        };
      }

      return {
        message: "Chave Pix encontrada",
        tokensLeft: user.bucket.tokens,
        owner: "Usuário Teste",
        pixKey: args.pixKey
      };
    }
  }
};

export const yoga = createYoga({
  schema: createSchema({
    typeDefs,
    resolvers
  }),

  context: ({ request }) => {
    const auth = request.headers.get("authorization");

    const user = getUserByBearerToken(auth || "");

    return {
      user
    };
  }
});