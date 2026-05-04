# Use Node 22 base image
FROM node:22

# Set working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./      
RUN npm ci                

# Copy the rest of the app
COPY . .

# Expose the port the app listens on
#EXPOSE 3000
ENV PORT=5000

# Start the app
CMD ["node", "index.js"]