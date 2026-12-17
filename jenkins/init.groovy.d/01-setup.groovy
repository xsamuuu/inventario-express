import jenkins.model.Jenkins
import hudson.security.HudsonPrivateSecurityRealm
import hudson.security.FullControlOnceLoggedInAuthorizationStrategy
import org.jenkinsci.plugins.workflow.job.WorkflowJob
import org.jenkinsci.plugins.workflow.cps.CpsScmFlowDefinition
import hudson.plugins.git.GitSCM
import hudson.plugins.git.BranchSpec

def j = Jenkins.get()
def user = System.getenv('JENKINS_ADMIN_USER') ?: 'admin'
def pass = System.getenv('JENKINS_ADMIN_PASSWORD')

// Usuario administrador
def realm = new HudsonPrivateSecurityRealm(false)
realm.createAccount(user, pass)
j.setSecurityRealm(realm)
def auth = new FullControlOnceLoggedInAuthorizationStrategy()
auth.setAllowAnonymousRead(false)
j.setAuthorizationStrategy(auth)
j.setNumExecutors(2)

// Job del pipeline desde el repositorio (Pipeline script from SCM)
def repo = System.getenv('REPO_URL') ?: 'https://github.com/xsamuuu/inventario-express.git'
def name = 'inventario-express-pipeline'
if (j.getItem(name) == null) {
    def job = j.createProject(WorkflowJob, name)
    def scm = new GitSCM(GitSCM.createRepoList(repo, null), [new BranchSpec('*/main')], null, null, [])
    job.setDefinition(new CpsScmFlowDefinition(scm, 'Jenkinsfile'))
    job.setDescription('Pipeline CI/CD de Inventario Express')
    job.save()
}
j.save()
