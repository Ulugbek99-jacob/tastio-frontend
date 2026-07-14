import { gql } from "@apollo/client";

export const GET_RESTAURANTS = gql`
  query GetRestaurants($filter: RestaurantsFilter) {
    restaurants(filter: $filter) {
      _id
      name
      cuisine
      priceRange
      rating
      reviewCount
      status
      address
      emoji
      imageUrl
      chefId
      distance
      deliveryTime
    }
  }
`;

export const GET_RESTAURANT = gql`
  query GetRestaurant($id: ID!) {
    restaurant(id: $id) {
      _id
      name
      cuisine
      priceRange
      rating
      reviewCount
      status
      address
      description
      emoji
      imageUrl
      chefId
      phone
      website
      createdAt
    }
  }
`;

export const GET_CHEFS = gql`
  query GetChefs {
    chefs {
      _id
      name
      specialty
      rating
      reviewCount
      bio
      imageUrl
      initials
    }
  }
`;

export const GET_CHEF = gql`
  query GetChef($id: ID!) {
    chef(id: $id) {
      _id
      name
      specialty
      rating
      reviewCount
      bio
      imageUrl
      initials
    }
  }
`;

export const LOGIN = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        _id
        name
        email
        role
      }
    }
  }
`;

export const SIGNUP = gql`
  mutation Signup($name: String!, $email: String!, $password: String!) {
    signup(name: $name, email: $email, password: $password) {
      token
      user {
        _id
        name
        email
        role
      }
    }
  }
`;

export const GET_FAQS = gql`
  query GetFaqs {
    faqs {
      _id
      question
      answer
    }
  }
`;

export const GET_NOTICES = gql`
  query GetNotices {
    notices {
      _id
      title
      content
      createdAt
    }
  }
`;

export const SEND_CONTACT_MESSAGE = gql`
  mutation SendContactMessage($name: String!, $email: String!, $subject: String!, $message: String!) {
    sendContactMessage(name: $name, email: $email, subject: $subject, message: $message) {
      _id
    }
  }
`;
