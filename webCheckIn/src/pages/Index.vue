<template>
  <div>
    <div class="fixed-center" style="z-index: -1">
      <div class="col-xs-12 text-center">
        <img
          alt="Web Check In logo"
          class='logo-centro'
          src="~assets/icono.png"
        >
        <h3 class="web">Web <span class="checkin">Check In</span></h3>
      </div>
    </div>
  </div>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'PageIndex'
})
</script>

<style lang="sass" scoped>
.web
  color: #021E26
  font-family:'Arial Helvetica' sans-serif
  font-weight: lighter
  margin-top: 5px
  margin-bottom: 5px

.checkin
  color: #FF7515
  font-family:'Arial Helvetica' sans-serif
  font-weight: 'Arial Narrow Bold' sans-serif

.logo-centro
  width: 7rem

</style>
