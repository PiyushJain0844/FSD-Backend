// Experiment 4: Set up a basic GraphQL API using Express.

import express from "express";
import { GraphQLObjectType, GraphQLSchema, GraphQLString, GraphQLID, GraphQLList, GraphQLNonNull } from "graphql";
import { createHandler } from "graphql-http/lib/use/express";

const app = express();

// Sample data
let users = [
    { id: "1", name: "Krish", email: "krish@gmail.com" },
    { id: "2", name: "Rahul", email: "rahul@gmail.com" }
];

// Define User Type
const UserType = new GraphQLObjectType({
    name: "User",
    fields: {
        id: { type: GraphQLID },
        name: { type: GraphQLString },
        email: { type: GraphQLString }
    }
});

// Define Query
const RootQuery = new GraphQLObjectType({
    name: "Query",
    fields: {
        users: {
            type: new GraphQLList(UserType),
            resolve() {
                return users;
            }
        },

        hello: {
            type: GraphQLString,
            resolve() {
                return "Hello from GraphQL API!";
            }
        }
    }
});

// Define Mutation
const RootMutation = new GraphQLObjectType({
    name: "Mutation",
    fields: {
        addUser: {
            type: UserType,
            args: {
                name: { type: new GraphQLNonNull(GraphQLString) },
                email: { type: new GraphQLNonNull(GraphQLString) }
            },
            resolve(parent, args) {
                const newUser = {
                    id: String(users.length + 1),
                    name: args.name,
                    email: args.email
                };

                users.push(newUser);
                return newUser;
            }
        }
    }
});

// Create GraphQL Schema
const schema = new GraphQLSchema({
    query: RootQuery,
    mutation: RootMutation
});

// Create GraphQL API endpoint
app.all("/graphql", createHandler({ schema }));

// Start Server
app.listen(4000, () => {
    console.log("GraphQL server running at http://localhost:4000/graphql");
});