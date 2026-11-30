ARG BUILD_IMAGE

FROM $BUILD_IMAGE

RUN mkdir /app

WORKDIR /app

COPY . .

EXPOSE 3000

ENTRYPOINT ["npm","run","start"]

# Start the application with PM2
#CMD ["pm2-runtime","start", "npm", "--", "start"] 