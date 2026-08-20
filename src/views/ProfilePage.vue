<script setup>

  //console.log('test')

  import { ref } from 'vue'

  const showRegisterForm = ref(false)
  const showLoginForm = ref(true)

  const toggleFormWrapper = () => {
    showLoginForm.value = !showLoginForm.value
    showRegisterForm.value = !showRegisterForm.value
  }

  const first_name = ref('')
  const last_name = ref('')
  const email = ref('')
  const password = ref('')

  const error = ref(false)

</script>


<template>

  <h2>Profile</h2>

  <div id="login-wrapper" v-if="showLoginForm">

    <h3>Login</h3>
    <p v-show="error" class="error">Erreur de login/password</p>

    <div class="login-form-wrapper">
      <form action="" class="login-form" @submit.prevent="connexion">
        <input type="text" name="login" placeholder="adresse email" v-model.lazy.trim="email"><br>
        <input type="text" name="password" placeholder="password" v-model.lazy.trim="password"><br>
        <button>Connection</button>
      </form>
    </div>

    <a href="" @click.prevent="toggleFormWrapper">Vous n'avez pas encore de compte ?</a>

  </div>

  <div id="register-wrapper" v-if="showRegisterForm">

    <h3>Register</h3>
    <p v-show="error" class="error">Erreur : cette adresse mail est déjà utilisée</p>

    <div class="register-form-wrapper">
      <form action="" class="register-form" @submit.prevent="connexion">
        <input type="text" name="login" placeholder="prénom" v-model.lazy.trim="first_name"><br>
        <input type="text" name="login" placeholder="nom" v-model.lazy.trim="last_name"><br>
        <input type="text" name="login" placeholder="adresse email" v-model.lazy.trim="email"><br>
        <input type="text" name="password" placeholder="password" v-model.lazy.trim="password"><br>
        <button>Connection</button>
      </form>
    </div>

    <a href="" @click.prevent="toggleFormWrapper">Vous avez déjà un compte ?</a>

  </div>

</template>


<style scoped>

  .error {
    color: red;
  }

  .hidden {
    display: none;
  }

</style>