namespace Banco
{
    public partial class Banco : Form
    {
        public Banco()
        {
            InitializeComponent();
            WindowState = FormWindowState.Maximized;
            Text = "Gestión Bancaria";

            // PictureBox en la esquina superior izquierda
            var pictureBoxIzquierda = new PictureBox
            {
                Image = Properties.Resources.logo,
                SizeMode = PictureBoxSizeMode.Zoom,
                Size = new System.Drawing.Size(300, 300),
                Location = new System.Drawing.Point(30, 10),
                BackColor = System.Drawing.Color.Transparent
            };
            Controls.Add(pictureBoxIzquierda);

            // PictureBox en la esquina superior derecha
            var pictureBoxDerecha = new PictureBox
            {
                Image = Properties.Resources.logo,
                SizeMode = PictureBoxSizeMode.Zoom,
                Size = new System.Drawing.Size(300, 300),
                // Calcula la posición derecha según el ancho del formulario
                Anchor = AnchorStyles.Top | AnchorStyles.Right,
                Location = new System.Drawing.Point(this.ClientSize.Width - 321, 10), // 64 + 10 de margen
                BackColor = System.Drawing.Color.Transparent
            };
            Controls.Add(pictureBoxDerecha);

            // Asegura que la imagen derecha se mantenga en la esquina al redimensionar
            this.Resize += (s, e) =>
            {
                pictureBoxDerecha.Location = new System.Drawing.Point(this.ClientSize.Width - 74, 10);
            };

            AutoScaleMode = AutoScaleMode.Dpi;
        }

        private void Abrir(Form hijo)
        {
            Hide();
            hijo.StartPosition = FormStartPosition.CenterScreen;
            hijo.FormClosed += (_, __) => Show(); // Al cerrar, reaparece Banco
            hijo.Show();
        }

        private void button1_Click(object sender, EventArgs e)
        {
            Abrir(new Ingresar());
        }

        private void button2_Click(object sender, EventArgs e)
        {
            Abrir(new Retirar());
        }

        private void button3_Click(object sender, EventArgs e)
        {
            Abrir(new Prestamo());
        }

        private void button4_Click(object sender, EventArgs e)
        {
            Abrir(new Domiciliacion());
        }

        private void button5_Click(object sender, EventArgs e)
        {
            Abrir(new Transferencia());
        }

        private void label1_Click(object sender, EventArgs e)
        {

        }

        private void label2_Click(object sender, EventArgs e)
        {

        }

        private void Banco_Load(object sender, EventArgs e)
        {

        }
    }

}
