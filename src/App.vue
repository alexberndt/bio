<template>
  <VideoHeader msg="Alex Berndt" id="video-header" />
  <ProfilePicture />
  <SocialMedia class="container social-media" />
  <Router class="container router" />
  <router-view class="container content" />
  <AppFooter :msg="`© ${year} by Alex Berndt`" :appVersion="appVersion" />
</template>

<script setup>
import VideoHeader from "@/components/VideoHeader.vue";
import ProfilePicture from "@/components/ProfilePicture.vue";
import SocialMedia from "@/components/SocialMedia.vue";
import Router from "@/components/Router.vue";
import AppFooter from "@/components/AppFooter.vue";
import { version as appVersion } from "../package.json";

const year = new Date().getFullYear();
</script>

<style lang="css">
@import "./assets/styles/variables.css";

#app {
  font-family: "Roboto Condensed", sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  z-index: -1;
}

.content {
  -webkit-overflow-scrolling: touch;
  flex: auto;
  padding-top: 5px;
  padding-bottom: 75px;
}

.container-fluid {
  padding-right: 0;
  padding-left: 0;
  margin-right: auto;
  margin-left: auto;
}
</style>
