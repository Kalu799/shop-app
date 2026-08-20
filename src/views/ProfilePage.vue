<script setup>

  //console.log('test')

  import { ref, onMounted } from 'vue'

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

  const notLogged = ref(true)

  const urlApi = 'http://localhost:3000/api/auth'

  const loginConnexion = async () => {
    await fetch(`${urlApi}/login`,
      {
        method: "POST",
        //headers: "Content-Type: application/json",
        body: JSON.stringify({
          email: email.value,
          password: password.value
        }),
      })
      .then (res => res.json())
      .then((res) => {console.log(res)})
      .catch (err => {console.log(err)})
  }

  const registerConnexion = async () => {
    await fetch(`${urlApi}/register`,
      {
        method: "POST",
        //headers: "Content-Type: application/json",
        body: JSON.stringify({
          "first_name": first_name.value,
          "last_name": last_name.value,
          "email": email.value,
          "password": password.value
        }),
      })
      .then (res => res.json())
      .then((res) => {console.log(res)})
      .catch (err => {console.log(err)})
  }

  onMounted(async () => {
    if(sessionStorage.token) {
      notLogged.value = ref(false)
    }
  })

</script>


<template>

  <h2>Profile</h2>

  <div class="froms-wrapper" v-if="notLogged">

    <div id="login-wrapper" v-if="showLoginForm">

      <h3>Login</h3>
      <p v-show="error" class="error">Erreur de login/password</p>

      <div class="login-form-wrapper">
        <form action="" class="login-form" @submit.prevent="loginConnexion">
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
        <form action="" class="register-form" @submit.prevent="registerConnexion">
          <input type="text" name="login" placeholder="prénom" v-model.lazy.trim="first_name"><br>
          <input type="text" name="login" placeholder="nom" v-model.lazy.trim="last_name"><br>
          <input type="text" name="login" placeholder="adresse email" v-model.lazy.trim="email"><br>
          <input type="text" name="password" placeholder="password" v-model.lazy.trim="password"><br>
          <button>Connection</button>
        </form>
      </div>

      <a href="" @click.prevent="toggleFormWrapper">Vous avez déjà un compte ?</a>

    </div>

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