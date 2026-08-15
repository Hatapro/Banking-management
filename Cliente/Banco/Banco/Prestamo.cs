using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Banco
{
    public partial class Prestamo : Form
    {
        public Prestamo()
        {
            InitializeComponent();
            WindowState = FormWindowState.Maximized;
            Text = "Prestamo";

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

        private void Prestamo_Load(object sender, EventArgs e)
        {

        }

        private void label1_Click(object sender, EventArgs e)
        {

        }

        private void label2_Click(object sender, EventArgs e)
        {

        }

        private void label3_Click(object sender, EventArgs e)
        {

        }

        private void textBox1_TextChanged(object sender, EventArgs e)
        {

        }

        private void label4_Click(object sender, EventArgs e)
        {

        }

        private void textBox2_TextChanged(object sender, EventArgs e)
        {

        }

        private void label5_Click(object sender, EventArgs e)
        {

        }

        private void textBox3_TextChanged(object sender, EventArgs e)
        {

        }

        private void label6_Click(object sender, EventArgs e)
        {

        }

        private void textBox4_TextChanged(object sender, EventArgs e)
        {

        }

        private void label7_Click(object sender, EventArgs e)
        {

        }

        private void textBox5_TextChanged(object sender, EventArgs e)
        {

        }

        private void label8_Click(object sender, EventArgs e)
        {

        }

        private void textBox6_TextChanged(object sender, EventArgs e)
        {

        }

        private void label9_Click(object sender, EventArgs e)
        {

        }

        private void textBox7_TextChanged(object sender, EventArgs e)
        {

        }

        private void label10_Click(object sender, EventArgs e)
        {

        }

        private void textBox8_TextChanged(object sender, EventArgs e)
        {

        }

        private void textBox10_TextChanged(object sender, EventArgs e)
        {

        }

        private void label12_Click(object sender, EventArgs e)
        {

        }

        private void textBox9_TextChanged(object sender, EventArgs e)
        {

        }

        private void label11_Click(object sender, EventArgs e)
        {

        }

        private void button1_Click(object sender, EventArgs e)
        {

        }

        private void label13_Click(object sender, EventArgs e)
        {

        }
    }
}
